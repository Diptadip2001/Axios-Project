// src/components/PostManager.js
import React, { useEffect, useState } from 'react';
import { makeRequest } from '../api';

const PostManager = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', body: '' });

  // GET
  const getData = () => {
    makeRequest('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        const editablePosts = res.data.slice(0, 5).map(post => ({
          ...post,
          isEditing: false,
          editTitle: post.title,
          editBody: post.body,
        }));
        setPosts(editablePosts);
      })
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
        const newEntry = {
          ...res.data,
          isEditing: false,
          editTitle: res.data.title,
          editBody: res.data.body,
        };
        setPosts([newEntry, ...posts]);
        setNewPost({ title: '', body: '' });
      })
      .catch(err => console.error(err));
  };

  // TOGGLE EDIT MODE
  const toggleEdit = (id, isEditing) => {
    setPosts(posts.map(p =>
      p.id === id ? { ...p, isEditing } : p
    ));
  };

  // UPDATE
  const updateData = (id) => {
    const postToUpdate = posts.find(p => p.id === id);
    makeRequest({
      url: `https://jsonplaceholder.typicode.com/posts/${id}`,
      method: 'PUT',
      data: JSON.stringify({
        id,
        title: postToUpdate.editTitle,
        body: postToUpdate.editBody,
        userId: postToUpdate.userId,
      }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    })
      .then(res => {
        const updatedPost = {
          ...res.data,
          isEditing: false,
          editTitle: res.data.title,
          editBody: res.data.body,
        };
        setPosts(posts.map(p => (p.id === id ? updatedPost : p)));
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
    <div style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2>Post Manager</h2>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          placeholder="Title"
          value={newPost.title}
          onChange={e => setNewPost({ ...newPost, title: e.target.value })}
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <input
          placeholder="Body"
          value={newPost.body}
          onChange={e => setNewPost({ ...newPost, body: e.target.value })}
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button onClick={postData} style={{ padding: '0.5rem 1rem' }}>Add Post</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map(post => (
          <li key={post.id} style={{
            background: '#f4f4f4',
            padding: '1rem',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            {post.isEditing ? (
              <>
                <input
                  value={post.editTitle}
                  onChange={e =>
                    setPosts(posts.map(p =>
                      p.id === post.id ? { ...p, editTitle: e.target.value } : p
                    ))
                  }
                  style={{ padding: '0.5rem' }}
                />
                <input
                  value={post.editBody}
                  onChange={e =>
                    setPosts(posts.map(p =>
                      p.id === post.id ? { ...p, editBody: e.target.value } : p
                    ))
                  }
                  style={{ padding: '0.5rem' }}
                />
                <div>
                  <button onClick={() => updateData(post.id)} style={{ marginRight: '0.5rem' }}>Save</button>
                  <button onClick={() => toggleEdit(post.id, false)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <div><strong>{post.title}</strong>: {post.body}</div>
                <div>
                  <button onClick={() => toggleEdit(post.id, true)} style={{ marginRight: '0.5rem' }}>Edit</button>
                  <button onClick={() => deleteData(post.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostManager;