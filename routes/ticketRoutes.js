const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.post('/tickets', (req, res) => {
  const { project_id, title, description, assigned_to } = req.body;

  const sql = 'INSERT INTO tickets (project_id, title, description, assigned_to) VALUES (?, ?, ?, ?)';
  db.query(sql, [project_id, title, description, assigned_to], (err, result) => {
    if (err) {
      return res.status(500).send('Error creating ticket');
    }

    const ticketId = result.insertId;

    const logSql = 'INSERT INTO activity_logs (ticket_id, project_id, action) VALUES (?, ?, ?)';
    db.query(logSql, [ticketId, project_id, 'Ticket created'], (err) => {
      if (err) {
        console.log('Error logging activity:', err);
      }
    });

    res.send('Ticket created successfully');
  });
});

router.get('/projects/:id/tickets', (req, res) => {
  const projectId = req.params.id;

  const sql = 'SELECT * FROM tickets WHERE project_id = ?';
  db.query(sql, [projectId], (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching tickets');
    }
    res.json(results);
  });
});

router.get('/tickets/:id', (req, res) => {
  const ticketId = req.params.id;

  const sql = 'SELECT * FROM tickets WHERE id = ?';
  db.query(sql, [ticketId], (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching ticket');
    }

    if (results.length === 0) {
      return res.status(404).send('Ticket not found');
    }

    res.json(results[0]);
  });
});

router.patch('/tickets/:id', (req, res) => {
  const ticketId = req.params.id;
  const { status, assigned_to } = req.body;

  const sql = 'UPDATE tickets SET status = ?, assigned_to = ? WHERE id = ?';
  db.query(sql, [status, assigned_to, ticketId], (err, result) => {
    if (err) {
      return res.status(500).send('Error updating ticket');
    }

    const logSql = 'INSERT INTO activity_logs (ticket_id, action) VALUES (?, ?)';
    db.query(logSql, [ticketId, `Status changed to ${status}`], (err) => {
      if (err) {
        console.log('Error logging activity:', err);
      }
    });

    res.send('Ticket updated successfully');
  });
});

router.get('/tickets/:id/activity', (req, res) => {
  const ticketId = req.params.id;

  const sql = 'SELECT * FROM activity_logs WHERE ticket_id = ? ORDER BY created_at ASC';
  db.query(sql, [ticketId], (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching activity');
    }
    res.json(results);
  });
});

module.exports = router;
