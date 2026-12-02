import { useState } from 'react';
import Shell from '../components/Shell.jsx';
import { createBooking, errorMessage } from '../api.js';

// Swap for a GET /spaces call once your backend exposes one.
const SPACES = [
  { id: 'study-room-1', name: 'Study Room 1' },
  { id: 'study-room-2', name: 'Study Room 2' },
  { id: 'computer-lab', name: 'Computer Lab' },
  { id: 'meeting-room', name: 'Meeting Room' },
];

const EMPTY = { space: '', date: '', startTime: '', endTime: '' };

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (form.endTime <= form.startTime) {
      setMessage({ type: 'error', text: 'The end time must be after the start time.' });
      return;
    }

    setLoading(true);
    try {
      await createBooking(form);
      setMessage({ type: 'success', text: 'Your space is booked. See you at the library!' });
      setForm(EMPTY);
    } catch (err) {
      setMessage({ type: 'error', text: errorMessage(err, 'We could not book that space. Please try again.') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Shell>
      <section className="form-page">
        <p className="eyebrow">A QUIET PLACE TO WORK</p>
        <h1 className="form-title">Book a space<span className="heading-period">.</span></h1>
        <form className="form-card" onSubmit={handleSubmit}>
          {message && (
            <p className={message.type === 'error' ? 'form-error' : 'form-success'} role={message.type === 'error' ? 'alert' : 'status'}>
              {message.text}
            </p>
          )}
          <label className="field">
            <span>SPACE</span>
            <select name="space" value={form.space} onChange={handleChange} required>
              <option value="">Choose a space…</option>
              {SPACES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>DATE</span>
            <input type="date" name="date" min={today} value={form.date} onChange={handleChange} required />
          </label>
          <div className="field-row">
            <label className="field">
              <span>START TIME</span>
              <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>END TIME</span>
              <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required />
            </label>
          </div>
          <button className="primary-btn" disabled={loading}>{loading ? 'BOOKING…' : 'BOOK SPACE'}</button>
        </form>
      </section>
    </Shell>
  );
}
