const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/tickets/:id/comments', (req, res) => {
  const ticketId = req.params.id;

  const sql = 'SELECT * FROM comments WHERE ticket_id = ?';
  db.query(sql, [ticketId], (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching comments');
    }
    res.json(results);
  });
});

router.post('/tickets/:id/comments', (req, res) => {
  const ticketId = req.params.id;
  const { user_id, text } = req.body;

  const sql = 'INSERT INTO comments (ticket_id, user_id, text) VALUES (?, ?, ?)';
  db.query(sql, [ticketId, user_id, text], (err, result) => {
    if (err) {
      return res.status(500).send('Error adding comment');
    }

    const logSql = 'INSERT INTO activity_logs (ticket_id, action) VALUES (?, ?)';
    db.query(logSql, [ticketId, 'Comment added'], (err) => {
      if (err) {
        console.log('Error logging activity:', err);
      }
    });

    res.send('Comment added successfully');
  });
});

module.exports = router;
