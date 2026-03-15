import { Link } from 'react-router-dom';
import { Play, Clock, Star, Calendar } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';
import WatchlistButton from '../../watchlist/components/WatchlistButton';

const MovieDetailsHero = ({ movie, onPlayTrailer }) => {
    const year = (movie.release_date || '').substring(0, 4);
    const hours = Math.floor(movie.runtime / 60);
    const mins = movie.runtime % 60;
    const rating = movie.vote_average?.toFixed(1);
    const director = movie.credits?.crew?.find((c) => c.job === 'Director');

    return (
        <div className="relative w-full min-h-[85vh] flex items-end">
            {/* Backdrop */}
            <div className="absolute inset-0 z-0">
                <img
                    src={`${imageBaseUrl}original${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-8 relative z-10 pb-12 pt-32">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {/* Poster */}
                    <div className="hidden md:block flex-shrink-0 w-64 lg:w-72">
                        <img
                            src={`${imageBaseUrl}w500${movie.poster_path}`}
                            alt={movie.title}
                            className="w-full rounded-xl shadow-2xl border border-border-subtle"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-4 max-w-2xl">
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
                            {movie.title}
                        </h1>

                        {movie.tagline && (
                            <p className="text-primary-light italic text-lg">{movie.tagline}</p>
                        )}

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                            <div className="flex items-center gap-1 text-yellow-500">
                                <Star size={16} fill="currentColor" />
                                <span className="font-semibold">{rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                <span>{year}</span>
                            </div>
                            {movie.runtime > 0 && (
                                <div className="flex items-center gap-1">
                                    <Clock size={14} />
                                    <span>{hours}h {mins}m</span>
                                </div>
                            )}
                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-2">
                            {movie.genres?.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="px-3 py-1 text-xs font-medium rounded-full border border-border-medium bg-bg-surface backdrop-blur-sm text-text-secondary"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        {/* Overview */}
                        <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                            {movie.overview}
                        </p>

                        {/* Director */}
                        {director && (
                            <p className="text-text-muted text-sm">
                                Director: <Link to={`/person/${director.id}`} className="text-primary hover:underline">{director.name}</Link>
                            </p>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-4 mt-2">
                            <button
                                onClick={onPlayTrailer}
                                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                            >
                                <Play size={20} fill="currentColor" />
                                Play Trailer
                            </button>
                            
                            <WatchlistButton 
                                item={{ ...movie, media_type: 'movie' }} 
                                className="bg-bg-surface border border-border-subtle p-3 rounded-full hover:bg-bg-surface-hover shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailsHero;
