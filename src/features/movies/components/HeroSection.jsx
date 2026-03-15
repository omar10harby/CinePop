import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';

const HeroSection = ({ movie }) => {
    if (!movie) return <div className="h-[70vh] w-full bg-bg-base animate-pulse"></div>;

    return (
        <div className="relative w-full h-[100vh] flex items-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={`${imageBaseUrl}original${movie.backdrop_path}`}
                    alt={movie.title || movie.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-8 relative z-10 pb-10 mt-20">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 max-w-3xl drop-shadow-lg">
                    {movie.title || movie.name}
                </h1>

                <div className="flex items-center gap-4 text-sm md:text-base text-text-secondary mb-6 drop-shadow">
                    <span className="font-semibold text-green-400">{(movie.vote_average * 10).toFixed(0)}% Match</span>
                    <span>{(movie.release_date || movie.first_air_date || '').substring(0, 4)}</span>
                </div>

                <p className="max-w-xl text-text-secondary text-sm md:text-lg mb-8 line-clamp-3 md:line-clamp-4 drop-shadow">
                    {movie.overview}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                    <Link
                        to={movie.media_type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 md:px-8 py-3 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95"
                    >
                        <Play size={20} fill="currentColor" />
                        Watch Trailer
                    </Link>
                    <Link
                        to={movie.media_type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`}
                        className="flex items-center gap-2 bg-bg-surface backdrop-blur-md border border-border-medium text-text-primary px-6 md:px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 hover:bg-bg-surface-hover active:scale-95"
                    >
                        <Info size={20} />
                        More Info
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
