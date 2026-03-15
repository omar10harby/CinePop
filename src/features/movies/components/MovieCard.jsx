import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';
import WatchlistButton from '../../watchlist/components/WatchlistButton';

const MovieCard = ({ movie }) => {
    // Ensure media_type is set for the watchlist logic
    const item = { ...movie, media_type: movie.media_type || 'movie' };
    const linkPath = item.media_type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`;

    return (
        <Link 
            to={linkPath}
            className="group relative flex flex-col rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/30 border border-white/5 bg-bg-surface"
        >
            <div className="relative aspect-[2/3] overflow-hidden w-full">
                {movie.poster_path ? (
                    <img
                        src={`${imageBaseUrl}w500${movie.poster_path}`}
                        alt={movie.title || movie.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full bg-bg-surface flex items-center justify-center text-text-muted">
                        No Image
                    </div>
                )}
                
                {/* Rating Overlay (Top Left) */}
                <div className="absolute top-3 left-3 z-10">
                    <div className="flex items-center gap-1 bg-bg-base/60 backdrop-blur-md px-2 py-1 rounded-md text-yellow-500 text-xs font-medium border border-border-subtle shadow-lg">
                        <Star size={12} fill="currentColor" />
                        <span>{movie.vote_average?.toFixed(1) || '0.0'}</span>
                    </div>
                </div>

                {/* Watchlist Button Overlay (Top Right) */}
                <div className="absolute top-2 right-2 z-10 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <WatchlistButton 
                        item={item} 
                        className="p-2 rounded-full bg-bg-base/60 backdrop-blur-md border border-border-subtle hover:bg-bg-base/80 shadow-lg" 
                    />
                </div>

                {/* Bottom Info Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-base via-bg-base/80 to-transparent p-4 pt-20 flex flex-col justify-end translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="font-bold text-text-primary text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors">
                        {movie.title || movie.name}
                    </h3>
                    <span className="text-xs text-text-secondary mt-1 font-medium">
                        {(movie.release_date || movie.first_air_date || '').substring(0, 4)}
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
