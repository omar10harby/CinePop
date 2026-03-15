import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeMovies } from '../features/movies/moviesSlice';
import HeroSection from '../features/movies/components/HeroSection';
import MovieSlider from '../features/movies/components/MovieSlider';
import SkeletonHero from '../ui/SkeletonHero';
import SkeletonSlider from '../ui/SkeletonSlider';
import toast from 'react-hot-toast';

const Home = () => {
    const dispatch = useDispatch();
    const { trending, nowPlaying, topRated, upcoming, status, error } = useSelector((state) => state.movies);

    useEffect(() => {
        document.title = 'CinePop — Discover Movies & TV Shows';
        return () => { document.title = 'CinePop'; };
    }, []);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchHomeMovies());
        }
        if (status === 'failed' && error) {
            toast.error(error || 'Failed to load movies');
        }
    }, [status, dispatch, error]);

    // Pick a stable hero movie (only recalculate when trending data changes)
    const heroMovie = useMemo(() => {
        if (trending.length === 0) return null;
        return trending[Math.floor(Math.random() * Math.min(5, trending.length))];
    }, [trending]);
    if (status === 'loading') {
        return (
            <div className="pb-16 flex flex-col gap-12">
                <SkeletonHero />
                <div className="flex flex-col gap-12 md:gap-14 -mt-10 md:-mt-20 relative z-30">
                    <SkeletonSlider />
                    <SkeletonSlider />
                </div>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="min-h-screen flex items-center justify-center text-center px-4">
                <div>
                    <h2 className="text-2xl font-bold text-primary mb-2">Oops! Something went wrong</h2>
                    <p className="text-text-muted">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pb-16">
            <HeroSection movie={heroMovie} />

            {/* Movie Sections */}
            <div className="relative z-20 mt-8 md:mt-12 flex flex-col gap-12 md:gap-14">
                <MovieSlider title="Trending Now" movies={trending} />
                <MovieSlider title="Now Playing" movies={nowPlaying} />
                <MovieSlider title="Top Rated" movies={topRated} />
                <MovieSlider title="Upcoming" movies={upcoming} />
            </div>
        </div>
    );
};

export default Home;
