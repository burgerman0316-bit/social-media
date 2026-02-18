import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [username, setUsername] = useState('');
  const [content, setContent] = useState('');

  // Fetch posts from backend
  const fetchPosts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !content) return alert("Please fill in both fields");

    try {
      const response = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, content }),
      });

      if (response.ok) {
        setContent(''); // Clear input
        fetchPosts();   // Refresh feed
      }
    } catch (error) {
      console.error("Error posting:", error);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>SocialSphere</h1>
      </header>

      <form className="post-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Your Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
        <textarea 
          placeholder="What's happening?" 
          value={content} 
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <button type="submit">Post</button>
      </form>

      <div className="feed">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h3>@{post.username}</h3>
            <p>{post.content}</p>
            <small>{post.timestamp}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
