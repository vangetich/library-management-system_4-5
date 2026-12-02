import { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react';

const GUEST = 'guest';
const keyFor = (owner) => `readingList:${owner}`;
const idOf = (book) => book.id ?? book._id;

function load(owner) {
  try {
    const raw = localStorage.getItem(keyFor(owner));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Who owns the list on first load: the logged-in user, otherwise "guest".
function currentOwner() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if (localStorage.getItem('token') && user) return user.id ?? user._id ?? user.email ?? GUEST;
  } catch {
    /* ignore */
  }
  return GUEST;
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some((b) => idOf(b) === idOf(action.payload))) return state; // no duplicates
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((b) => idOf(b) !== action.payload); // payload = book id
    case 'CLEAR_LIST':
      return [];
    case 'SET_LIST': // used when switching between guest and account lists
      return action.payload;
    default:
      return state;
  }
}

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const [owner, setOwner] = useState(currentOwner);
  const [list, dispatch] = useReducer(readingListReducer, owner, load);

  // Persist to localStorage whenever the list (or its owner) changes.
  useEffect(() => {
    localStorage.setItem(keyFor(owner), JSON.stringify(list));
  }, [list, owner]);

  const addBook = (book) =>
    dispatch({ type: 'ADD_BOOK', payload: { id: book.id, title: book.title, author: book.author, genreName: book.genreName ?? book.genre?.name } });
  const removeBook = (id) => dispatch({ type: 'REMOVE_BOOK', payload: id });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });
  const hasBook = (id) => list.some((b) => idOf(b) === id);

  // STRETCH: on login, merge the guest's list into the account's saved list.
  const switchToUser = useCallback((userId) => {
    const guestList = load(GUEST);
    const merged = [...load(userId)];
    guestList.forEach((book) => {
      if (!merged.some((m) => idOf(m) === idOf(book))) merged.push(book);
    });
    localStorage.setItem(keyFor(userId), JSON.stringify(merged));
    localStorage.removeItem(keyFor(GUEST));
    setOwner(userId);
    dispatch({ type: 'SET_LIST', payload: merged });
  }, []);

  const switchToGuest = useCallback(() => {
    setOwner(GUEST);
    dispatch({ type: 'SET_LIST', payload: load(GUEST) });
  }, []);

  return (
    <ReadingListContext.Provider
      value={{ list, count: list.length, addBook, removeBook, clearList, hasBook, switchToUser, switchToGuest }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) throw new Error('useReadingList must be used inside <ReadingListProvider>');
  return ctx;
}
