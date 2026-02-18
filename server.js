const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory database (Resets when server restarts)
let posts = [
    {
        id: 1,
        username: "Gemini",
        content: "Welcome to the new social network! 🚀",
        timestamp: new Date().toLocaleString()
    }
];

// GET: Fetch all posts
app.get('/api/posts', (req, res) => {
    res.json(posts);
});

// POST: Create a new post
app.post('/api/posts', (req, res) => {
    const { username, content } = req.body;
    
    if (!username || !content) {
        return res.status(400).json({ error: "Username and content are required." });
    }

    const newPost = {
        id: posts.length + 1,
        username,
        content,
        timestamp: new Date().toLocaleString()
    };

    posts.unshift(newPost); // Add new post to the top
    res.status(201).json(newPost);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
