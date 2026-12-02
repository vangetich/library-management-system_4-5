import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Shell from '../components/Shell.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';
import { errorMessage, login, saveSession } from '../api.js';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { switchToUser } = useReadingList();
  const redirectTo = location.state?.from || '/';

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(form);
      const user = saveSession(data, { email: form.email });
      switchToUser(user.id ?? user._id ?? user.email); // stretch: merge guest list
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(errorMessage(err, err.message === 'The server did not return a token.' ? err.message : 'Login failed. Check your details.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <section className="form-page">
        <p className="eyebrow">WELCOME BACK</p>
        <h1 className="form-title">Log in<span className="heading-period">.</span></h1>
        <form className="form-card" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label className="field">
            <span>EMAIL</span>
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>PASSWORD</span>
            <input name="password" type="password" autoComplete="current-password" value={form.password} onChange={handleChange} required />
          </label>
          <button className="primary-btn" disabled={loading}>{loading ? 'LOGGING IN…' : 'LOG IN'}</button>
          <p className="form-alt">New here? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </Shell>
  );
}
