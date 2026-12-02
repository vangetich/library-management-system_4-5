import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';
import { clearSession, getStoredUser } from '../api.js';

export default function Navbar() {
  const { count, switchToGuest } = useReadingList();
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem('token'));
  const user = getStoredUser();

  const handleLogout = () => {
    clearSession();
    switchToGuest();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Open Shelf home">
        <span className="brand-mark" aria-hidden="true">O</span>
        <span>open<span className="brand-light">shelf</span></span>
      </Link>

      <nav className="nav-links" aria-label="Main">
        <NavLink to="/reading-list" className="nav-link">
          READING LIST <span className="nav-count" aria-label={`${count} books`}>{count}</span>
        </NavLink>
        <NavLink to="/book-space" className="nav-link">BOOK A SPACE</NavLink>
        {loggedIn ? (
          <>
            {user?.name && <span className="nav-user">{user.name.toUpperCase()}</span>}
            <button type="button" className="nav-link nav-button" onClick={handleLogout}>LOG OUT</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-link">LOG IN</NavLink>
            <NavLink to="/register" className="nav-link nav-cta">REGISTER</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
