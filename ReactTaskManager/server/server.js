const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/tasks', (req, res) => {
    db.all('SELECT * FROM tasks', [], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

app.post('/api/tasks', (req, res) => {
    const { text } = req.body;
    db.run('INSERT INTO tasks (text) VALUES (?)', [text], function(err) {
        if (err) throw err;
        res.json({ id: this.lastID });
    });
});

app.listen(3001, () => console.log('Server running on port 3001'));