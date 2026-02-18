const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
// Railway provides the PORT environment variable automatically
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let posts = [
    {
        id: 1,
        username: "System",
        content: "Deployment successful! 🚀",
        timestamp: new Date().toLocaleString()
    }
];

app.get('/api/posts', (req, res) => {
    res.json(posts);
});

app.post('/api/posts', (req, res) => {
    const { username, content } = req.body;
    if (!username || !content) return res.status(400).send("Missing data");

    const newPost = {
        id: Date.now(),
        username,
        content,
        timestamp: new Date().toLocaleString()
    };
    posts.unshift(newPost);
    res.status(201).json(newPost);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
