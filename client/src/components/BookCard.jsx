import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const covers = ['cover-sage', 'cover-rose', 'cover-ochre', 'cover-blue', 'cover-violet', 'cover-clay'];

export default function BookCard({ book, index }) {
  const { addBook, removeBook, hasBook } = useReadingList();
  const saved = hasBook(book.id);
  const genre = book.genre?.name || book.genreName || 'From the collection';
  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className={`book-cover ${covers[index % covers.length]}`} aria-label={`View ${book.title}`}>
        <span className="cover-topline">OPEN SHELF · {String(book.id).padStart(3, '0')}</span>
        <span className="cover-art" aria-hidden="true"><span /><span /><span /></span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
        <span className="cover-bottom">A BOOK FOR EVERY SEASON</span>
      </Link>
      <div className="book-card-copy">
        <div><span className="book-genre">{genre}</span><h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2></div>
        <p>{book.author}</p>
        <button
          type="button"
          className={`list-btn${saved ? ' is-saved' : ''}`}
          onClick={() => (saved ? removeBook(book.id) : addBook(book))}
        >
          {saved ? '✓ ON YOUR LIST' : '+ READING LIST'}
        </button>
      </div>
    </article>
  );
}
