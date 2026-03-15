import { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const GenreFilter = ({ genres, selectedGenre, onSelect }) => {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    useEffect(() => {
        checkScroll();
        const el = scrollRef.current;
        el?.addEventListener('scroll', checkScroll, { passive: true });
        window.addEventListener('resize', checkScroll);
        return () => {
            el?.removeEventListener('scroll', checkScroll);
            window.removeEventListener('resize', checkScroll);
        };
    }, [genres]);

    const scroll = (dir) => {
        scrollRef.current?.scrollBy({ left: dir * 200, behavior: 'smooth' });
    };

    return (
        <div className="relative group/genre">
            {/* Left fade + arrow */}
            {canScrollLeft && (
                <button
                    onClick={() => scroll(-1)}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-bg-base/80 backdrop-blur border border-border-subtle flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
                >
                    <ChevronLeft size={16} />
                </button>
            )}

            {/* Pills container */}
            <div
                ref={scrollRef}
                className="flex items-center gap-2 overflow-x-auto scrollbar-hide scroll-smooth px-1 py-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {/* "All" pill */}
                <button
                    onClick={() => onSelect(null)}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                        selectedGenre === null
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                            : 'bg-bg-surface text-text-secondary border-border-subtle hover:bg-bg-surface-hover hover:text-text-primary'
                    }`}
                >
                    All
                </button>

                {genres.map((genre) => (
                    <button
                        key={genre.id}
                        onClick={() => onSelect(genre.id)}
                        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                            selectedGenre === genre.id
                                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                                : 'bg-bg-surface text-text-secondary border-border-subtle hover:bg-bg-surface-hover hover:text-text-primary'
                        }`}
                    >
                        {genre.name}
                    </button>
                ))}
            </div>

            {/* Right fade + arrow */}
            {canScrollRight && (
                <button
                    onClick={() => scroll(1)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-bg-base/80 backdrop-blur border border-border-subtle flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
                >
                    <ChevronRight size={16} />
                </button>
            )}
        </div>
    );
};

export default GenreFilter;
