import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Shell from '../components/Shell.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';
import { errorMessage, login, register, saveSession } from '../api.js';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { switchToUser } = useReadingList();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      let data = await register(form);
      // If the API doesn't hand back a token on register, log in with the same details.
      if (!(data?.access_token ?? data?.accessToken ?? data?.token)) {
        data = await login({ email: form.email, password: form.password });
      }
      const user = saveSession(data, { name: form.name, email: form.email });
      switchToUser(user.id ?? user._id ?? user.email);
      navigate('/', { replace: true });
    } catch (err) {
      setError(errorMessage(err, 'Registration failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <section className="form-page">
        <p className="eyebrow">JOIN THE LIBRARY</p>
        <h1 className="form-title">Register<span className="heading-period">.</span></h1>
        <form className="form-card" onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label className="field">
            <span>NAME</span>
            <input name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>EMAIL</span>
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>PASSWORD</span>
            <input name="password" type="password" autoComplete="new-password" minLength={6} value={form.password} onChange={handleChange} required />
          </label>
          <button className="primary-btn" disabled={loading}>{loading ? 'CREATING ACCOUNT…' : 'CREATE ACCOUNT'}</button>
          <p className="form-alt">Already a member? <Link to="/login">Log in</Link></p>
        </form>
      </section>
    </Shell>
  );
}
