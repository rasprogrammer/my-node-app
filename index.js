const express = require('express');

const app = express();
const port = 8000;

app.get('/', (req, res) => {
    res.send("hello");
})

app.get('/index', (req, res) => {
    return res.end("hello");
})

app.listen(port, () => console.log('My Node App'));