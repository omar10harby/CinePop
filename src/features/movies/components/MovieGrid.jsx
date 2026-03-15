import MovieCard from './MovieCard';
import SkeletonCard from '../../../ui/SkeletonCard';
import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const MovieGrid = ({ movies, isLoading, hasMore, onLoadMore }) => {
    const { ref, inView } = useInView({
        threshold: 0,
        rootMargin: '100px',
    });

    // Trigger load more when the observer is in view
    if (inView && hasMore && !isLoading && movies.length > 0) {
        onLoadMore();
    }

    return (
        <div>
            {/* Grid */}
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
                {isLoading && movies.length === 0 ? (
                    Array(10).fill(0).map((_, index) => (
                        <motion.div key={`skeleton-${index}`} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                            <SkeletonCard />
                        </motion.div>
                    ))
                ) : (
                    movies.map((movie) => (
                        <motion.div key={movie.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                            <MovieCard movie={movie} />
                        </motion.div>
                    ))
                )}
            </motion.div>

            {/* Empty state */}
            {!isLoading && movies.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p className="text-slate-400 text-lg">No movies found</p>
                    <p className="text-slate-500 text-sm mt-1">
                        Try a different genre or sort option
                    </p>
                </div>
            )}

            {/* Load more / spinner - using intersection observer */}
            <div className="flex justify-center mt-10 pb-8" ref={ref}>
                {isLoading ? (
                    <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                ) : hasMore && movies.length > 0 ? (
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin opacity-50" />
                ) : movies.length > 0 ? (
                    <p className="text-sm text-slate-500">You've reached the end</p>
                ) : null}
            </div>
        </div>
    );
};

export default MovieGrid;
