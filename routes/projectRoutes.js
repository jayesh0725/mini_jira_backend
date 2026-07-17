const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.post('/projects', (req, res) => {
  const { name, description } = req.body;

  const sql = 'INSERT INTO projects (name, description) VALUES (?, ?)';
  db.query(sql, [name, description], (err, result) => {
    if (err) {
      return res.status(500).send('Error creating project');
    }
    res.send('Project created successfully');
  });
});

router.get('/projects', (req, res) => {
  const sql = 'SELECT * FROM projects';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching projects');
    }
    res.json(results);
  });
});

router.get('/projects/:id', (req, res) => {
  const projectId = req.params.id;

  const sql = 'SELECT * FROM projects WHERE id = ?';
  db.query(sql, [projectId], (err, results) => {
    if (err) {
      return res.status(500).send('Error fetching project');
    }

    if (results.length === 0) {
      return res.status(404).send('Project not found');
    }

    res.json(results[0]);
  });
});

module.exports = router;
