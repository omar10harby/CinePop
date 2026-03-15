import { Play, Star, Calendar, Tv, Layers } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';
import WatchlistButton from '../../watchlist/components/WatchlistButton';

const TvDetailsHero = ({ show, onPlayTrailer }) => {
    const year = (show.first_air_date || '').substring(0, 4);
    const rating = show.vote_average?.toFixed(1);
    const creator = show.created_by?.[0];

    return (
        <div className="relative w-full min-h-[85vh] flex items-end">
            {/* Backdrop */}
            <div className="absolute inset-0 z-0">
                <img
                    src={`${imageBaseUrl}original${show.backdrop_path}`}
                    alt={show.name}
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
                            src={`${imageBaseUrl}w500${show.poster_path}`}
                            alt={show.name}
                            className="w-full rounded-xl shadow-2xl border border-border-subtle"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-4 max-w-2xl">
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
                            {show.name}
                        </h1>

                        {show.tagline && (
                            <p className="text-primary-light italic text-lg">{show.tagline}</p>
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
                            {show.number_of_seasons > 0 && (
                                <div className="flex items-center gap-1">
                                    <Layers size={14} />
                                    <span>{show.number_of_seasons} Season{show.number_of_seasons > 1 ? 's' : ''}</span>
                                </div>
                            )}
                            {show.number_of_episodes > 0 && (
                                <div className="flex items-center gap-1">
                                    <Tv size={14} />
                                    <span>{show.number_of_episodes} Episodes</span>
                                </div>
                            )}
                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-2">
                            {show.genres?.map((genre) => (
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
                            {show.overview}
                        </p>

                        {/* Creator */}
                        {creator && (
                            <p className="text-text-muted text-sm">
                                Created by: <span className="text-primary">{creator.name}</span>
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
                                item={{ ...show, media_type: 'tv' }} 
                                className="bg-bg-surface border border-border-subtle p-3 rounded-full hover:bg-bg-surface-hover shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TvDetailsHero;
