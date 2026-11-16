import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^.{6,}$/;

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setMessage('');
    if (!emailRegex.test(email)) return setError('Invalid email address');
    if (!passwordRegex.test(password)) return setError('Password must be at least 6 characters');
    const data = await register(email, password);
    if (data.user) {
      setMessage(data.message);
      setTimeout(() => navigate('/'), 2000);
    } else {
      setError(data.message || 'Registration failed');
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="sub">Join HaulMaster — pending admin approval</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {error && <p className="msg-error">{error}</p>}
          {message && <p className="msg-success">{message}</p>}
          <button type="submit" className="btn btn-success btn-full">Sign Up</button>
        </form>
        <div className="link-row">Already have an account? <Link to="/">Sign In</Link></div>
      </div>
    </div>
  );
}
