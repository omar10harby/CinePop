import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchDiscoverTv,
    fetchTvGenres,
    clearTvDiscover,
} from '../features/tvShows/tvShowsSlice';
import GenreFilter from '../features/movies/components/GenreFilter';
import SortDropdown from '../features/movies/components/SortDropdown';
import TvCard from '../features/tvShows/components/TvCard';
import SkeletonCard from '../ui/SkeletonCard';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const TvShows = () => {
    const dispatch = useDispatch();
    const {
        genres,
        discoverResults,
        discoverPage,
        discoverTotalPages,
        discoverStatus,
    } = useSelector((state) => state.tvShows);

    const [selectedGenre, setSelectedGenre] = useState(null);
    const [sortBy, setSortBy] = useState('popularity.desc');

    // Fetch genres once
    useEffect(() => {
        document.title = 'TV Shows — CinePop';
        if (genres.length === 0) {
            dispatch(fetchTvGenres());
        }
        return () => { document.title = 'CinePop'; };
    }, [dispatch, genres.length]);

    // Fetch shows whenever genre or sort changes
    useEffect(() => {
        dispatch(clearTvDiscover());
        dispatch(
            fetchDiscoverTv({ genreId: selectedGenre, sortBy, page: 1 })
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [dispatch, selectedGenre, sortBy]);

    const handleLoadMore = useCallback(() => {
        if (discoverStatus === 'loading') return;
        dispatch(
            fetchDiscoverTv({
                genreId: selectedGenre,
                sortBy,
                page: discoverPage + 1,
            })
        );
    }, [dispatch, selectedGenre, sortBy, discoverPage, discoverStatus]);

    const isLoading = discoverStatus === 'loading';
    const hasMore = discoverPage < discoverTotalPages;

    const { ref, inView } = useInView({
        threshold: 0,
        rootMargin: '100px',
    });

    useEffect(() => {
        if (inView && hasMore && !isLoading && discoverResults.length > 0) {
            handleLoadMore();
        }
    }, [inView, hasMore, isLoading, discoverResults.length, handleLoadMore]);

    return (
        <div className="pt-28 pb-16 px-4 md:px-8 container mx-auto">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
                    Explore TV Shows
                </h1>
                <p className="text-text-muted text-sm md:text-base">
                    Discover trending series, top-rated shows, and hidden gems.
                </p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="flex-1 min-w-0">
                    <GenreFilter
                        genres={genres}
                        selectedGenre={selectedGenre}
                        onSelect={setSelectedGenre}
                    />
                </div>
                <div className="shrink-0">
                    <SortDropdown value={sortBy} onChange={setSortBy} />
                </div>
            </div>

            {/* TV Grid */}
            <div>
                <motion.div 
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1 }
                        }
                    }}
                >
                    {isLoading && discoverResults.length === 0 ? (
                        Array(10).fill(0).map((_, index) => (
                            <motion.div key={`skeleton-${index}`} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                                <SkeletonCard />
                            </motion.div>
                        ))
                    ) : (
                        discoverResults.map((show) => (
                            <motion.div key={show.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                                <TvCard show={show} />
                            </motion.div>
                        ))
                    )}
                </motion.div>

                {/* Empty state */}
                {!isLoading && discoverResults.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <p className="text-text-muted text-lg">No shows found</p>
                        <p className="text-text-secondary text-sm mt-1">
                            Try a different genre or sort option
                        </p>
                    </div>
                )}

                {/* Load more / spinner - using intersection observer */}
                <div className="flex justify-center mt-10 pb-8" ref={ref}>
                    {isLoading ? (
                        <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                    ) : hasMore && discoverResults.length > 0 ? (
                        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin opacity-50" />
                    ) : discoverResults.length > 0 ? (
                        <p className="text-sm text-text-muted">You've reached the end</p>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default TvShows;
