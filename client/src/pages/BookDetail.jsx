import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Shell from '../components/Shell.jsx';
import { getBook } from '../api.js';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const { addBook, removeBook, hasBook } = useReadingList();
  const [book, setBook] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    getBook(id, controller.signal)
      .then((data) => {
        setBook(data);
        setStatus('ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error');
      });
    return () => controller.abort();
  }, [id]);

  return (
    <Shell>
      <section className="detail-page">
        <Link to="/" className="back-link">← BACK TO THE SHELVES</Link>
        {status === 'loading' && <div className="message-state" role="status"><span className="loading-mark" aria-hidden="true">✳</span><p>Finding that book…</p></div>}
        {status === 'error' && <div className="message-state error-state" role="alert"><span aria-hidden="true">!</span><p>We could not find this book. It may have moved to another shelf.</p></div>}
        {status === 'ready' && book && <div className="detail-layout">
          <div className="detail-cover">
            <span className="detail-cover-label">OPEN SHELF · {String(book.id).padStart(3, '0')}</span>
            <div className="detail-cover-art"><span /><span /><span /></div>
            <h1>{book.title}</h1>
            <p>{book.author}</p>
            <div className="cover-rule" />
            <span className="detail-cover-foot">A BOOK FOR EVERY SEASON</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">A LITTLE ABOUT THIS BOOK</p>
            <span className="detail-genre">{book.genreName || 'From the collection'}</span>
            <h2>{book.title}</h2>
            <p className="detail-byline">by <strong>{book.author}</strong></p>
            <p className="detail-description">Every book opens a door. Settle in, turn the first page, and let this story take you somewhere new.</p>
            <button
              type="button"
              className={`list-btn detail-list-btn${hasBook(book.id) ? ' is-saved' : ''}`}
              onClick={() => (hasBook(book.id) ? removeBook(book.id) : addBook(book))}
            >
              {hasBook(book.id) ? '✓ ON YOUR LIST' : '+ ADD TO READING LIST'}
            </button>
            <div className="detail-meta">
              <div><span>ON THE SHELF</span><strong>In the library catalog</strong></div>
              <div><span>ADDED TO THE COLLECTION</span><strong>{book.createdAt ? new Date(book.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' }) : 'Date unavailable'}</strong></div>
            </div>
            <Link to="/" className="detail-return">← EXPLORE MORE BOOKS</Link>
          </div>
        </div>}
      </section>
    </Shell>
  );
}
