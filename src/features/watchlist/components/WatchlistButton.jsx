import { BookmarkCheck, BookmarkPlus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from '../watchlistSlice';
import toast from 'react-hot-toast';

const WatchlistButton = ({ item, className = '' }) => {
    const dispatch = useDispatch();
    
    // Check if this specific item is in the watchlist
    const isInWatchlist = useSelector((state) => 
        selectIsInWatchlist(state, item.id, item.media_type)
    );

    const toggleWatchlist = (e) => {
        // Prevent clicking the button from triggering the card link
        e.preventDefault();
        e.stopPropagation();

        const displayTitle = item.title || item.name || 'Item';

        if (isInWatchlist) {
            dispatch(removeFromWatchlist({ id: item.id, media_type: item.media_type }));
            toast.success(`Removed "${displayTitle}" from Watchlist`, {
                icon: '🗑️',
            });
        } else {
            // Include essential properties needed to render a card later
            const watchlistItem = {
                id: item.id,
                media_type: item.media_type,
                title: item.title || item.name,
                name: item.name || item.title,
                poster_path: item.poster_path,
                vote_average: item.vote_average,
                release_date: item.release_date || item.first_air_date,
                first_air_date: item.first_air_date || item.release_date,
            };
            dispatch(addToWatchlist(watchlistItem));
            toast.success(`Added "${displayTitle}" to Watchlist`, {
                icon: '🔖',
            });
        }
    };

    return (
        <button
            onClick={toggleWatchlist}
            className={`flex items-center justify-center transition-all duration-300 ${className} ${
                isInWatchlist 
                    ? 'text-primary hover:text-red-400' 
                    : 'text-text-secondary hover:text-text-primary'
            }`}
            title={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            aria-label={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
        >
            {isInWatchlist ? (
                <BookmarkCheck size={24} className="fill-primary/20" />
            ) : (
                <BookmarkPlus size={24} />
            )}
        </button>
    );
};

export default WatchlistButton;
