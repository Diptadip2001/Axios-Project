// src/components/PostManager.js
import React, { useEffect, useState } from 'react';
import { makeRequest } from '../api';

const PostManager = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', body: '' });

  // GET
  const getData = () => {
    makeRequest('https://jsonplaceholder.typicode.com/posts')
      .then(res => setPosts(res.data.slice(0, 5))) // limit to 5
      .catch(err => console.error(err));
  };

  // POST
  const postData = () => {
    makeRequest({
      url: 'https://jsonplaceholder.typicode.com/posts',
      method: 'POST',
      data: JSON.stringify({ ...newPost, userId: 1 }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    })
      .then(res => {
        setPosts([res.data, ...posts]);
        setNewPost({ title: '', body: '' });
      })
      .catch(err => console.error(err));
  };

  // PUT
  const updateData = (id) => {
    makeRequest({
      url: `https://jsonplaceholder.typicode.com/posts/${id}`,
      method: 'PUT',
      data: JSON.stringify({ id, title: 'Updated', body: 'Updated body', userId: 1 }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    })
      .then(res => {
        setPosts(posts.map(p => (p.id === id ? res.data : p)));
      })
      .catch(err => console.error(err));
  };

  // DELETE
  const deleteData = (id) => {
    makeRequest({
      url: `https://jsonplaceholder.typicode.com/posts/${id}`,
      method: 'DELETE',
    })
      .then(() => {
        setPosts(posts.filter(p => p.id !== id));
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <h2>Post Manager</h2>
      <input
        placeholder="Title"
        value={newPost.title}
        onChange={e => setNewPost({ ...newPost, title: e.target.value })}
      />
      <input
        placeholder="Body"
        value={newPost.body}
        onChange={e => setNewPost({ ...newPost, body: e.target.value })}
      />
      <button onClick={postData}>Add Post</button>

      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>: {post.body}
            <button onClick={() => updateData(post.id)}>Update</button>
            <button onClick={() => deleteData(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostManager;