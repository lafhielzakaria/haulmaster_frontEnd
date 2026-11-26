import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/auth';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^.{6,}$/;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!emailRegex.test(email)) return setError('Invalid email address');
    if (!passwordRegex.test(password)) return setError('Password must be at least 6 characters');
    const data = await login(email, password);
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      navigate(data.user.role === 'admin' ? '/dashboard' : '/driver/dashboard');
    } else {
      setError(data.message || 'Login failed');
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="sub">Sign in to your HaulMaster account</p>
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
          <button type="submit" className="btn btn-primary btn-full">Sign In</button>
        </form>
        <div className="link-row">Don't have an account? <Link to="/signup">Sign Up</Link></div>
      </div>
    </div>
  );
}
