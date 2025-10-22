const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.get('/api/health', (req, res) => res.json({status: 'ok', time: new Date()}));
app.get('/api/hello', (req, res) => res.json({message: 'Hello from backend'}));

app.listen(port, () => console.log(`Backend listening on ${port}`));
