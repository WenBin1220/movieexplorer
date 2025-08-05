import React, { useState, useEffect } from 'react';
import { register, login, searchMovies, getSaved, saveMovie } from './api';

function App() {
  const [mode, setMode] = useState('login'); // login/register
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [saved, setSaved] = useState([]);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      getSaved(token).then(r => setSaved(r.data)).catch(() => {});
    }
  }, [token]);

  const handleAuth = async () => {
    try {
      if (mode === 'login') {
        const res = await login(username, password);
        setToken(res.data.token);
      } else {
        await register(username, password);
        setMode('login');
        alert('Registered. Please log in.');
      }
    } catch (e) {
      alert('Auth failed');
    }
  };

  const doSearch = async () => {
    try {
      const res = await searchMovies(query);
      setResults(res.data.Search || []);
    } catch {
      alert('Search error');
    }
  };

  const addMovie = async (m) => {
    if (!token) return alert('Login first');
    await saveMovie({
      imdbID: m.imdbID,
      title: m.Title,
      year: m.Year,
      poster: m.Poster,
      notes
    }, token);
    const updated = await getSaved(token);
    setSaved(updated.data);
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Movie Explorer</h1>

      {!token && (
        <div>
          <div>
            <button onClick={() => setMode('login')}>Login</button>
            <button onClick={() => setMode('register')}>Register</button>
          </div>
          <div>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button onClick={handleAuth}>{mode === 'login' ? 'Login' : 'Register'}</button>
          </div>
        </div>
      )}

      {token && (
        <div>
          <p>Logged in as {username}</p>
          <div>
            <input placeholder="Search movies" value={query} onChange={e => setQuery(e.target.value)} />
            <button onClick={doSearch}>Search</button>
          </div>
          <div style={{ marginTop: 10 }}>
            <h2>Results</h2>
            {results.map(m => (
              <div key={m.imdbID} style={{ border: '1px solid #ccc', padding: 5, marginBottom: 5 }}>
                <strong>{m.Title} ({m.Year})</strong><br/>
                <img src={m.Poster} alt="" width={100} /><br/>
                <input placeholder="Your notes" value={note} onChange={e => setNote(e.target.value)} />
                <button onClick={() => addMovie(m)}>Save</button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <h2>Saved Movies</h2>
            {saved.map(m => (
              <div key={m._id} style={{ border: '1px solid #999', padding: 5, marginBottom: 5 }}>
                <strong>{m.title} ({m.year})</strong><br/>
                <p>Notes: {m.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
