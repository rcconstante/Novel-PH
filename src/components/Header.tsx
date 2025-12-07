import { Link } from 'react-router-dom';
import { Search, User, Ghost } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-accent shadow-lg border-b border-brand-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo and Nav */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-dark p-1.5 rounded-full">
              <Ghost className="w-5 h-5 text-brand-purple" />
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white font-bold text-sm hover:text-white/80 transition-colors">Home</Link>
            <Link to="/bookmarks" className="text-white font-bold text-sm hover:text-white/80 transition-colors">Bookmarks</Link>
            <Link to="/comics" className="text-white font-bold text-sm hover:text-white/80 transition-colors">Comics</Link>
            <Link to="/recruitment" className="text-white font-bold text-sm hover:text-white/80 transition-colors">Recruitment</Link>
          </nav>
        </div>

        {/* Search and Auth */}
        <div className="flex items-center gap-4 flex-1 justify-end max-w-md">
          <div className="relative w-full max-w-xs hidden sm:block">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-brand-dark/50 border border-brand-purple/30 rounded text-sm px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:border-white/50"
            />
            <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-300" />
          </div>

          <button className="flex items-center gap-2 bg-brand-purple hover:bg-white/10 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
            <User className="w-4 h-4" />
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
