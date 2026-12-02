import { Link } from 'react-router-dom';
import Shell from '../components/Shell.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { list, count, removeBook, clearList } = useReadingList();

  return (
    <Shell>
      <section className="catalog-section">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR PICKS</p><h2>Reading list<span className="heading-period">.</span></h2></div>
          <p className="catalog-count">{count} {count === 1 ? 'BOOK' : 'BOOKS'} SAVED</p>
        </div>

        {count === 0 ? (
          <div className="message-state">
            <span className="empty-mark" aria-hidden="true">⌕</span>
            <p>Your list is empty. Browse the shelves and save a few books for later.</p>
            <Link to="/" className="text-link">BROWSE THE COLLECTION <span aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <>
            <ul className="reading-list">
              {list.map((book) => (
                <li key={book.id} className="reading-item">
                  <div>
                    <Link to={`/books/${book.id}`} className="reading-title">{book.title}</Link>
                    <p className="reading-author">{book.author}</p>
                  </div>
                  <button type="button" className="ghost-btn" onClick={() => removeBook(book.id)}>REMOVE</button>
                </li>
              ))}
            </ul>
            <button type="button" className="ghost-btn clear-btn" onClick={clearList}>CLEAR LIST</button>
          </>
        )}
      </section>
    </Shell>
  );
}
