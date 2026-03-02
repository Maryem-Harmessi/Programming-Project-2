import { useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import Button from './Button';

export default function SearchBar({ onSearch, placeholder = "Search tasks..." }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-earth/40" size={18} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-earth/20 bg-white pl-10 pr-10 py-2.5 text-sm text-earth shadow-soft placeholder:text-earth/40 focus:outline-none focus:ring-2 focus:ring-bay/50"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-earth/40 hover:text-earth transition-colors"
          >
            <FiX size={18} />
          </button>
        )}
      </div>
      <Button type="submit" variant="primary" icon={FiSearch}>
        Search
      </Button>
    </form>
  );
}