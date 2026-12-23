const express = require('express');

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {

    res.send("🎯 Victim server running");
});

app.post('/login', (req, res) => {

    const { username, password } = req.body;

    console.log("Victim:", username, password);

    res.json({
        message: 'Login OK',
        data: req.body
    });
});

app.listen(4000, () => {

    console.log("🎯 Victim running at 4000");
});