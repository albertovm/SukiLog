/*
 * This file is part of VLCJ.
 *
 * VLCJ is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * VLCJ is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with VLCJ.  If not, see <http://www.gnu.org/licenses/>.
 *
 * Copyright 2015 Caprica Software Limited.
 */
package uk.co.caprica.vlcjplayer.view.analysis.marks;

import java.awt.BorderLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import javax.swing.DefaultListModel;
import javax.swing.JButton;

import javax.swing.JLabel;
import javax.swing.JList;
import static javax.swing.JOptionPane.showMessageDialog;
import javax.swing.JPanel;
import javax.swing.JScrollPane;
import javax.swing.ListSelectionModel;

import net.miginfocom.swing.MigLayout;
import static uk.co.caprica.vlcjplayer.Application.resources;
import uk.co.caprica.vlcjplayer.view.BasePanel;
import uk.co.caprica.vlcjplayer.view.main.PlaytimeGet;
import static uk.co.caprica.vlcjplayer.time.Time.formatTime;

public class MovePanel extends BasePanel {

    private long TimegetView;

    private final JLabel marksLabel;
    DefaultListModel marksFight;
    
    public MovePanel() {

        marksFight = new DefaultListModel();
        JList markList = new JList(marksFight);

        JPanel contentPane = new JPanel();
        contentPane.setLayout(new BorderLayout());

        JPanel controlsPane = new JPanel();
        controlsPane.setLayout(new MigLayout("fillx", "[][][][][]", "[]5[]5[]5[]5[]"));

        contentPane.add(controlsPane, BorderLayout.NORTH);
        setLayout(new BorderLayout());
        add(contentPane, BorderLayout.CENTER);

        this.markDB();

        marksLabel = new JLabel(resources().getString("dialog.analysis.field.marks"));
        markList.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);
        markList.setSelectedIndex(0);
        markList.setVisibleRowCount(20);
        markList.setFixedCellWidth(100);

        JScrollPane marksListScrollPane = new JScrollPane(markList);
        JButton showButton = new JButton(resources().getString("dialog.analysis.field.select"));

        showButton.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {

                insertDB();
                marksFight.clear();
                markDB();
                System.out.println(WazaPanel.selectedVideo);
            }
        });

        controlsPane.add((showButton), "wrap");
        //controlsPane.add((marksLabel), "");
        controlsPane.add(marksListScrollPane);
    }

    public void markDB() {

        Connection c = null;
        Statement stmt = null;
        try {
            Class.forName("org.sqlite.JDBC");
            c = DriverManager.getConnection("jdbc:sqlite:videok.db");
            c.setAutoCommit(false);
            //System.out.println("OPEN FIGHTER");

            stmt = c.createStatement();

            ResultSet at = stmt.executeQuery("select at.mark_time from marks_waza at where at.mark_lt_id = " + WazaPanel.selectedVideo);
            while (at.next()) {
                long at_marks = at.getInt("mark_time");

                long at_data = at_marks;
                marksFight.addElement(formatTime(at_data));

                //System.out.println( "Name = " + formatTime(at_marks));
                //System.out.println();
            }
            stmt.close();
            c.close();
        } catch (Exception e) {
            System.err.println(e.getClass().getName() + ": " + e.getMessage());
            //System.exit(0);
            showMessageDialog(null, e.getClass().getName() + ": " + e.getMessage());
        }
        //System.out.println("CLOSE FIGHTER");
    }
    
    public void insertDB() {

        Connection c = null;
        Statement stmt = null;
        
        TimegetView = PlaytimeGet.timeGet;
        
        try {
            Class.forName("org.sqlite.JDBC");
            c = DriverManager.getConnection("jdbc:sqlite:videok.db");
            //c.setAutoCommit(true);
            //System.out.println(TimegetView);

            stmt = c.createStatement();

            stmt.executeUpdate("insert into marks (mark_time, mark_lt_id) values(" + 
                    TimegetView + ", " + WazaPanel.selectedVideo + ")");
            stmt.close();
            c.close();
            
        } catch (Exception e) {
            System.err.println(e.getClass().getName() + ": " + e.getMessage());
            //System.exit(0);
            showMessageDialog(null, e.getClass().getName() + ": " + e.getMessage());
        }
    }
}
