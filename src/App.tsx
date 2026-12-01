import { useState } from 'react';

type Book = { id: number; title: string; author: string; category: string; color: string; ink: string; year: string; design: number };
const books: Book[] = [
  { id: 1, title: 'The Creative Act', author: 'Rick Rubin', category: 'Arts & Design', color: '#e6dfce', ink: '#34392f', year: '2023', design: 1 },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', category: 'Personal Growth', color: '#ece8df', ink: '#a87b3f', year: '2018', design: 2 },
  { id: 3, title: 'The Psychology of Money', author: 'Morgan Housel', category: 'Business', color: '#224d3e', ink: '#f2e5c4', year: '2020', design: 3 },
  { id: 4, title: 'A Little Life', author: 'Hanya Yanagihara', category: 'Fiction', color: '#a6b2a5', ink: '#203b31', year: '2015', design: 4 },
  { id: 5, title: 'Design of Everyday Things', author: 'Don Norman', category: 'Arts & Design', color: '#c95d40', ink: '#fff0d8', year: '2013', design: 5 },
  { id: 6, title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', color: '#2c3e5b', ink: '#f2d892', year: '2020', design: 6 },
];
function Icon({ name, className = '' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    book: <><path d="M12 5C8 2 3 3 3 3v16s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2Z" /><path d="M12 5v16" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4Z" />,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a6 6 0 0 1 3 5" /></>,
    bell: <><path d="M5 16h14l-2-4V8a5 5 0 0 0-10 0v4Zm5 4h4" /></>,
    chevron: <path d="m9 5 7 7-7 7" />,
    check: <path d="m5 12 4 4L19 6" />,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3v.1" /></>,
  };
  return <svg className={`h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.book}</svg>;
}
function Cover({ book, small = false }: { book: Book; small?: boolean }) {
  return <div style={{ backgroundColor: book.color, color: book.ink }} className={`relative flex flex-col items-center overflow-hidden border-l-4 border-black/15 px-3 text-center shadow-[5px_6px_12px_#00000016] ${small ? 'h-16 w-12 shrink-0 justify-center rounded-sm' : 'h-52 w-36 rounded-r-sm pt-6'}`}>
    {!small && <><span className="text-[12px] tracking-[.15em] uppercase">{book.author}</span><span className={`relative z-10 mt-5 font-serif leading-tight ${book.id === 3 ? 'text-2xl' : 'text-[26px]'}`}>{book.title}</span>
      <div className={`absolute ${book.design % 2 ? 'bottom-5 h-16 w-16 rounded-full border' : '-bottom-10 h-28 w-28 rotate-45 border-[12px]'} border-current`} />
      <span className="absolute bottom-3 text-xs">{book.design === 1 ? 'A WAY OF BEING' : '•'}</span></>}
    {small && <Icon name="book" />}
  </div>;
}
export default function App() {
  const [view, setView] = useState('Overview');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All books');
  const [borrowed, setBorrowed] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('folio-loans') || '[]'); } catch { return []; }
  });
  const [saved, setSaved] = useState<number[]>([]);
  const [notice, setNotice] = useState('');
  const [showNotice, setShowNotice] = useState(false);
  function borrow(id: number) {
    const next = borrowed.includes(id) ? borrowed.filter(item => item !== id) : [...borrowed, id];
    setBorrowed(next);
    try { localStorage.setItem('folio-loans', JSON.stringify(next)); } catch { setNotice('Browser storage is unavailable. Changes last for this session.'); }
    setNotice(next.includes(id) ? 'Book borrowed. Enjoy your next chapter!' : 'Book returned. Thank you!');
  }
  const filtered = books.filter(b => (category === 'All books' || b.category === category) &&
    `${b.title} ${b.author}`.toLowerCase().includes(query.toLowerCase()) &&
    (view !== 'My bookshelf' || saved.includes(b.id)) && (view !== 'Borrowed books' || borrowed.includes(b.id)));
  const nav = [['Overview', 'grid'], ['Book catalog', 'book'], ['My bookshelf', 'bookmark'], ['Borrowed books', 'clock']];
  return <div className="min-h-screen overflow-x-hidden bg-[#f8f9f6] font-sans text-[#27382f] selection:bg-[#ddebcd]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-[#e4e8df] bg-[#fcfdf9] px-5 py-9 lg:flex">
      <a href="#" onClick={() => setView('Overview')} className="mb-12 flex min-h-11 items-center gap-3 px-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#254c38] text-white"><Icon name="book" /></span>
        <span className="font-serif text-3xl tracking-tight">folio<span className="text-[#769457]">.</span></span>
      </a>
      <p className="mb-4 px-4 text-xs font-semibold tracking-[.16em] text-[#687361]">YOUR LIBRARY</p>
      <nav className="space-y-2">{nav.map(([label, icon]) => <button key={label} onClick={() => { setView(label); setCategory('All books'); }} className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-4 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#547347] ${view === label ? 'bg-[#eaf0e2] font-semibold text-[#315333]' : 'text-[#65705f] hover:bg-[#f0f3ec]'}`}><Icon name={icon} />{label}{label === 'Borrowed books' && borrowed.length > 0 && <span className="ml-auto rounded bg-white px-2 py-0.5 text-xs">{borrowed.length}</span>}</button>)}</nav>
      <div className="mt-10 border-t border-[#e4e8df] pt-7">
        <p className="px-4 text-xs font-semibold tracking-[.16em] text-[#687361]">DISCOVER</p>
        {['Fiction', 'Arts & Design', 'Personal Growth', 'Business'].map((c, i) => <button key={c} onClick={() => { setView('Book catalog'); setCategory(c); }} className="flex min-h-11 w-full items-center gap-3 px-4 text-sm text-[#65705f] hover:text-[#254c38]"><span className={`h-2 w-2 rounded-full ${['bg-[#7c9862]', 'bg-[#cc9c64]', 'bg-[#8399b0]', 'bg-[#b58e99]'][i]}`} />{c}</button>)}
      </div>
      <div className="mt-auto rounded-xl bg-[#f0f2e9] p-4">
        <span className="font-serif text-lg">A little help?</span><p className="mt-2 text-sm leading-6 text-[#65705f]">Your next great read is just a question away.</p>
        <button onClick={() => { setNotice('Search by title or author, choose a category, then select Borrow. Your loans are saved on this device.'); setShowNotice(true); }} className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold"><Icon name="help" />Library guide<Icon name="arrow" /></button>
      </div>
      <div className="mt-6 flex items-center gap-3 border-t border-[#e4e8df] px-2 pt-5"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8d8c1] text-sm font-semibold">AJ</div><div><p className="text-sm font-semibold">Alex Johnson</p><p className="text-xs text-[#65705f]">Local preview member</p></div></div>
    </aside>
    <div className="lg:ml-60">
      <header className="flex min-h-24 items-center justify-between gap-4 border-b border-[#e4e8df] bg-[#fcfdf9] px-6 md:px-10">
        <div className="flex items-center gap-2 text-sm text-[#65705f]"><span>Library</span><Icon name="chevron" className="!h-3 !w-3" /><span className="text-[#27382f]">{view}</span></div>
        <div className="flex items-center gap-5"><span className="hidden text-sm text-[#65705f] md:block">A good day to turn a page.</span><button aria-label="Show notifications" aria-pressed={showNotice} onClick={() => setShowNotice(!showNotice)} className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#e4e8df] hover:bg-[#edf1e7]"><Icon name="bell" /><span className="absolute right-3 top-2 h-1.5 w-1.5 rounded-full bg-[#8a9e62]" /></button></div>
      </header>
      <nav className="flex gap-2 overflow-x-auto border-b border-[#e4e8df] px-5 py-2 lg:hidden">{nav.map(([label]) => <button key={label} onClick={() => setView(label)} className={`min-h-11 shrink-0 rounded-lg px-3 text-sm ${view === label ? 'bg-[#eaf0e2] font-semibold' : ''}`}>{label}</button>)}</nav>
      <main className="mx-auto max-w-[1500px] px-6 py-8 md:px-10">
        {showNotice && <div role="status" className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-[#d4dfc7] bg-[#edf3e7] px-5 py-3 text-sm"><span>{notice || 'You’re all caught up. Discover something new in the catalog.'}</span><button aria-label="Dismiss notification" className="min-h-11 px-3" onClick={() => setShowNotice(false)}>✕</button></div>}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><div className="mb-2 text-xs font-semibold uppercase tracking-[.17em] text-[#737e68]">YOUR PERSONAL READING SPACE</div><h1 className="font-serif text-3xl tracking-tight md:text-4xl">{view === 'Overview' ? 'Welcome back, Alex' : view}<span className="text-[#82975c]">.</span></h1><p className="mt-3 text-sm text-[#65705f]">{view === 'Overview' ? 'A world of stories, ideas, and possibilities. What will you discover today?' : 'Find your next chapter, one book at a time.'}</p></div><span className="text-sm text-[#65705f]">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></div>
        {view === 'Overview' && <>
          <section className="relative mb-7 flex min-h-56 items-center overflow-hidden rounded-2xl bg-[#e9eddf] px-7 py-8 md:px-9">
            <div className="relative z-10 max-w-md"><span className="text-xs font-semibold uppercase tracking-[.18em] text-[#506343]">BETWEEN THE COVERS</span><h2 className="mt-3 font-serif text-3xl leading-tight md:text-[36px]">Your next chapter<br />starts here.</h2><p className="mt-3 max-w-xs text-sm leading-6 text-[#56634f]">Explore the shelves. Follow your curiosity.<br />Find a book that stays with you.</p><button onClick={() => setView('Book catalog')} className="mt-5 flex min-h-11 items-center gap-5 rounded-lg bg-[#2c4f39] px-5 text-sm font-medium text-white hover:bg-[#1e3b29]">Explore the catalog<Icon name="arrow" /></button></div>
            <div aria-hidden="true" className="absolute -right-4 top-11 hidden h-64 w-[45%] items-end justify-center gap-3 sm:flex">
              <div className="-rotate-[14deg] translate-y-8"><Cover book={books[2]} /></div><div className="-ml-12 -rotate-3 -translate-y-1"><Cover book={books[0]} /></div><div className="-ml-12 rotate-[15deg] translate-y-5"><Cover book={books[4]} /></div>
            </div>
          </section>
          <section aria-label="Library statistics" className="mb-9 grid grid-cols-2 gap-3 xl:grid-cols-4">{[
            ['Books in library', books.length.toString().padStart(2, '0'), 'book', 'A little world of possibility'],
            ['Currently borrowed', borrowed.length.toString().padStart(2, '0'), 'bookmark', 'Stories in your hands'],
            ['Available to borrow', (books.length - borrowed.length).toString().padStart(2, '0'), 'check', 'Ready for your next read'],
            ['On your bookshelf', saved.length.toString().padStart(2, '0'), 'clock', 'Saved for a quiet moment'],
          ].map(([label, value, icon, caption]) => <div key={label} className="rounded-xl border border-[#e2e7dc] bg-[#fdfefb] p-5"><div className="flex items-center justify-between gap-2"><span className="text-sm text-[#65705f]">{label}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf1e7] text-[#60774f]"><Icon name={icon} className="!h-4 !w-4" /></span></div><p className="mt-2 font-serif text-3xl">{value}</p><p className="mt-2 text-xs text-[#65705f]">{caption}</p></div>)}</section>
        </>}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-2xl">{view === 'Overview' ? 'Find your next great read' : view === 'My bookshelf' ? 'Saved for later' : view === 'Borrowed books' ? 'Your current reads' : 'Explore the collection'}</h2><p className="mt-1 text-sm text-[#65705f]">{view === 'Overview' ? 'Handpicked stories and fresh perspectives for curious minds.' : `${filtered.length} books in this collection`}</p></div>{view === 'Overview' && <button onClick={() => setView('Book catalog')} className="flex min-h-11 items-center gap-3 text-sm font-semibold">View all books<Icon name="arrow" /></button>}</div>
          <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Book categories">{['All books', 'Fiction', 'Arts & Design', 'Personal Growth', 'Business'].map(c => <button key={c} role="tab" aria-selected={category === c} onClick={() => setCategory(c)} className={`min-h-11 rounded-lg px-3 text-sm transition-colors ${category === c ? 'bg-[#2c4f39] text-white' : 'text-[#65705f] hover:bg-[#e9eddf]'}`}>{c}</button>)}</div>
            <label className="flex min-h-11 items-center gap-2 rounded-lg border border-[#dfe5d7] bg-white px-3"><Icon name="search" className="text-[#65705f]" /><input aria-label="Search books or authors" placeholder="Search books or authors..." value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 bg-transparent text-sm outline-none placeholder:text-[#65705f] focus-visible:ring-2 focus-visible:ring-[#769457]" /></label>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filtered.map(book => <article key={book.id} className="group min-w-0 overflow-hidden rounded-xl border border-[#e1e6db] bg-[#fdfefb]">
              <div className="relative flex h-60 items-center justify-center bg-[#eef0e9]">
                <div className="transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"><Cover book={book} /></div>
                <button aria-label={`${saved.includes(book.id) ? 'Unsave' : 'Save'} ${book.title}`} aria-pressed={saved.includes(book.id)} onClick={() => setSaved(saved.includes(book.id) ? saved.filter(id => id !== book.id) : [...saved, book.id])} className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full ${saved.includes(book.id) ? 'bg-[#2c4f39] text-white' : 'bg-[#fdfefb] text-[#52654c]'} shadow-sm`}><Icon name="bookmark" /></button>
              </div>
              <div className="p-5"><div className="mb-2 flex items-center justify-between gap-2"><span className="text-xs text-[#65705f]">{book.category}</span><span className={`flex items-center gap-1.5 text-xs ${borrowed.includes(book.id) ? 'text-[#8a5b2b]' : 'text-[#466b3b]'}`}><span className={`h-1.5 w-1.5 rounded-full ${borrowed.includes(book.id) ? 'bg-[#ad7b44]' : 'bg-[#74965c]'}`} />{borrowed.includes(book.id) ? 'On loan' : 'Available'}</span></div><h3 className="truncate font-serif text-xl" title={book.title}>{book.title}</h3><p className="mt-1 text-sm text-[#65705f]">{book.author}</p><div className="mt-4 flex items-center justify-between border-t border-[#e8ebE2] pt-3"><span className="text-xs text-[#65705f]">Published {book.year}</span><button onClick={() => { borrow(book.id); setShowNotice(true); }} className="flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-[#345639] hover:bg-[#edf1e7]">{borrowed.includes(book.id) ? 'Return book' : 'Borrow book'}<Icon name="arrow" className="!h-4 !w-4" /></button></div></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="rounded-xl border border-dashed border-[#cbd5bf] px-6 py-16 text-center"><Icon name="book" className="mx-auto mb-3 !h-8 !w-8" /><h3 className="font-serif text-2xl">A new chapter awaits</h3><p className="mt-2 text-sm text-[#65705f]">{view === 'My bookshelf' ? 'Save books with the bookmark button to find them here.' : view === 'Borrowed books' ? 'Browse the catalog and borrow your first book.' : 'Try another search or category.'}</p><button onClick={() => { setView('Book catalog'); setQuery(''); setCategory('All books'); }} className="mt-4 min-h-11 rounded-lg bg-[#2c4f39] px-5 text-sm text-white">Explore all books</button></div>}
        </section>
        <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-[#e1e6db] pt-6 text-xs text-[#65705f]"><span>folio. — A home for curious minds.</span><span>Interactive preview · Loans saved on this device · No Java server connected</span></footer>
      </main>
    </div>
  </div>;
}
