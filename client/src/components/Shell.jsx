import Navbar from './Navbar.jsx';

export default function Shell({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main>{children}</main>
      <footer className="site-footer"><span>OPEN SHELF LIBRARY</span><span>GOOD BOOKS FIND THEIR PEOPLE.</span></footer>
    </div>
  );
}
