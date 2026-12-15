const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const dataDir = path.join(root, 'data');
const defaultFile = 'SukiLog.xml';
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
let activeFile = defaultFile;

function esc(value = '') { return String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;' }[c])); }
function unesc(value = '') { return value.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&'); }
function safeFile(name = activeFile) { if (!/^[\p{L}\p{N} _.-]+\.xml$/u.test(name) || name.startsWith('.')) throw new Error('Nome de arquivo XML inválido'); return path.join(dataDir, name); }
function parseData(xml) {
  if (!/<(?:sukilog|videok)\b/i.test(xml)) throw new Error('O arquivo não parece ser um XML do SukiLog');
  const list = (tag, fields) => [...xml.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)<\\/${tag}>`, 'g'))].map(m => {
    const item = { id: (m[1].match(/\bid="([^"]*)"/) || [,''])[1] };
    for (const field of fields) item[field] = unesc((m[2].match(new RegExp(`<${field}>([\\s\\S]*?)<\\/${field}>`)) || [,''])[1]);
    return item;
  });
  return {
    event: unesc((xml.match(/<event>([\s\S]*?)<\/event>/) || [,''])[1]),
    location: unesc((xml.match(/<location>([\s\S]*?)<\/location>/) || [,''])[1]),
    athletes: list('athlete',['name','academy','gender','age']),
    fights: list('fight',['date','phase','athleteA','athleteB','video','scalePixels','scaleLength']),
    marks: list('mark',['fightId','time','type','athleteId','technicalPattern','waza','target','movementFamily','movement','movementDirection','maai','distanceAction','technique','result','reviewed','note','annotation'])
  };
}
function readData(file = activeFile) { return parseData(fs.readFileSync(safeFile(file), 'utf8')); }
function writeData(d, file = activeFile) {
  const records = (tag, arr, fields) => arr.map(x => `  <${tag} id="${esc(x.id)}">\n${fields.map(f=>`    <${f}>${esc(x[f] || '')}</${f}>`).join('\n')}\n  </${tag}>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sukilog version="1">\n  <event>${esc(d.event)}</event>\n  <location>${esc(d.location)}</location>\n  <athletes>\n${records('athlete',d.athletes,['name','academy','gender','age'])}\n  </athletes>\n  <fights>\n${records('fight',d.fights,['date','phase','athleteA','athleteB','video','scalePixels','scaleLength'])}\n  </fights>\n  <marks>\n${records('mark',d.marks,['fightId','time','type','athleteId','technicalPattern','waza','target','movementFamily','movement','movementDirection','maai','distanceAction','technique','result','reviewed','note','annotation'])}\n  </marks>\n</sukilog>\n`;
  fs.mkdirSync(dataDir, { recursive: true }); const target=safeFile(file),tmp=target+'.tmp';fs.writeFileSync(tmp,xml);fs.renameSync(tmp,target);
}
function listFiles() { fs.mkdirSync(dataDir,{recursive:true});return fs.readdirSync(dataDir).filter(n=>/^[\p{L}\p{N} _.-]+\.xml$/u.test(n)&&!n.startsWith('.')).map(name=>{try{const d=readData(name);return{name,event:d.event,location:d.location,athletes:d.athletes.length,fights:d.fights.length}}catch{return{name,event:'Arquivo XML inválido',location:'',athletes:0,fights:0}}}).sort((a,b)=>a.name.localeCompare(b.name)); }
function setActive(name){safeFile(name);if(!fs.existsSync(safeFile(name)))throw Error('Arquivo XML não encontrado');activeFile=name;fs.writeFileSync(path.join(dataDir,'.active'),name)}
function json(res,status,obj){res.writeHead(status,{'content-type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))}
function bodyJson(req, res, limit, callback) {
  let body=''; req.on('data',c=>{body+=c;if(body.length>limit){json(res,413,{error:'Arquivo grande demais'});req.destroy()}});
  req.on('end',()=>{try{callback(JSON.parse(body))}catch(e){json(res,400,{error:e.message||'JSON inválido'})}});
}
if(!fs.existsSync(safeFile(defaultFile)))writeData({event:'',location:'',athletes:[],fights:[],marks:[]},defaultFile);
try { const remembered=fs.readFileSync(path.join(dataDir,'.active'),'utf8').trim();safeFile(remembered);if(fs.existsSync(safeFile(remembered)))activeFile=remembered; } catch {}

const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/api/files'&&req.method==='GET')return json(res,200,{activeFile,files:listFiles()});
 if(url.pathname==='/api/files'&&req.method==='POST')return bodyJson(req,res,12_000_000,({action,name,content})=>{
  try {
   if(action==='select') setActive(name);
   else if(action==='create'){
    const clean=String(name||'').trim().replace(/\.xml$/i,'');if(!clean||clean==='.'||clean==='..'||/[\\/:*?"<>|]/.test(clean))throw Error('Digite um nome válido para o projeto');
    const file=clean+'.xml';safeFile(file);if(fs.existsSync(safeFile(file)))throw Error('Já existe um projeto com esse nome');
    writeData({event:clean,location:'',athletes:[],fights:[],marks:[]},file);setActive(file);
   } else if(action==='import') {
    const basename=path.basename(String(name||'').trim()).replace(/\.xml$/i,'').trim();if(!basename||basename==='.'||basename==='..'||/[\\/:*?"<>|]/.test(basename))throw Error('Nome de arquivo inválido');
    const file=basename+'.xml';safeFile(file);if(fs.existsSync(safeFile(file)))throw Error('Já existe um projeto com esse nome; renomeie o arquivo antes de importar');
    const data=parseData(String(content||''));writeData(data,file);setActive(file);
   } else throw Error('Ação inválida');
   json(res,200,{activeFile,files:listFiles(),data:readData()});
  }catch(e){json(res,400,{error:e.message})}
 });
 if(url.pathname==='/api/data'&&req.method==='GET')return json(res,200,readData());
 if(url.pathname==='/data/active.xml'&&req.method==='GET'){res.writeHead(200,{'content-type':'application/xml; charset=utf-8','content-disposition':`attachment; filename="${activeFile}"`});return fs.createReadStream(safeFile()).pipe(res)}
 if(url.pathname==='/api/data'&&req.method==='PUT')return bodyJson(req,res,1_000_000,d=>{try{if(!Array.isArray(d.athletes)||!Array.isArray(d.fights)||!Array.isArray(d.marks))throw Error('Estrutura inválida');writeData(d);json(res,200,{ok:true})}catch(e){json(res,400,{error:e.message})}});
 const rel=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname).replace(/^\/+/,''),file=path.resolve(root,rel);if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden')}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found')}res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(data)});
});
const port=Number(process.env.PORT||3000);server.listen(port,'127.0.0.1',()=>console.log(`SukiLog disponível em http://localhost:${port}`));
