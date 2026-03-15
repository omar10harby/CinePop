import { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setQuery } from '../searchSlice';

const SearchBar = () => {
    const dispatch = useDispatch();
    const { query } = useSelector((state) => state.search);
    const [localQuery, setLocalQuery] = useState(query);
    const inputRef = useRef(null);

    // Sync external query changes
    useEffect(() => {
        setLocalQuery(query);
    }, [query]);

    // Debounce internal typing
    useEffect(() => {
        const timer = setTimeout(() => {
            if (localQuery !== query) {
                dispatch(setQuery(localQuery));
            }
        }, 600);
        return () => clearTimeout(timer);
    }, [localQuery, dispatch, query]);

    const handleClear = () => {
        setLocalQuery('');
        dispatch(setQuery(''));
        inputRef.current?.focus();
    };

    return (
        <div className="relative w-full max-w-3xl mx-auto group">
            {/* Glow effect behind the bar */}
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-50 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative flex items-center w-full h-14 md:h-16 rounded-full bg-bg-surface backdrop-blur-md border border-border-medium shadow-2xl focus-within:border-primary/50 transition-colors duration-300">
                <div className="pl-6 text-text-muted group-focus-within:text-primary transition-colors">
                    <SearchIcon size={24} />
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                    placeholder="Search for movies, TV shows, or people..."
                    className="w-full h-full bg-transparent border-none outline-none px-4 text-text-primary placeholder:text-text-muted text-lg md:text-xl font-medium"
                    autoFocus
                />

                {localQuery && (
                    <button
                        onClick={handleClear}
                        className="pr-6 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
                        aria-label="Clear search"
                    >
                        <X size={24} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default SearchBar;
