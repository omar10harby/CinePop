import MovieCard from '../../movies/components/MovieCard';
import TvCard from '../../tvShows/components/TvCard';
import PersonCard from './PersonCard';
import SkeletonCard from '../../../ui/SkeletonCard';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const SearchResults = ({ results, isLoading, hasMore, onLoadMore }) => {
    const { ref, inView } = useInView({
        threshold: 0,
        rootMargin: '100px',
    });

    useEffect(() => {
        if (inView && hasMore && !isLoading && results.length > 0) {
            onLoadMore();
        }
    }, [inView, hasMore, isLoading, results.length, onLoadMore]);

    if (!isLoading && results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-text-secondary text-lg">No results found</p>
                <p className="text-text-muted text-sm mt-1">
                    Try checking your spelling or using different keywords
                </p>
            </div>
        );
    }

    return (
        <div>
            {/* Grid */}
            <div 
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
            >
                {isLoading && results.length === 0 ? (
                    Array(10).fill(0).map((_, index) => (
                        <div key={`skeleton-${index}`}>
                            <SkeletonCard />
                        </div>
                    ))
                ) : (
                    results.map((item) => {
                        // Provide a stable key using id + media_type
                        const key = `${item.media_type}-${item.id}`;
                        let CardContent = null;
                        
                        if (item.media_type === 'movie') {
                            CardContent = <MovieCard movie={item} />;
                        } else if (item.media_type === 'tv') {
                            CardContent = <TvCard show={item} />;
                        } else if (item.media_type === 'person') {
                            CardContent = <PersonCard person={item} />;
                        }
                        
                        return CardContent ? (
                            <div key={key}>
                                {CardContent}
                            </div>
                        ) : null;
                    })
                )}
            </div>

            {/* Load more / spinner - using intersection observer */}
            <div className="flex justify-center mt-12 mb-8 pb-8" ref={ref}>
                {isLoading ? (
                    <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                ) : hasMore && results.length > 0 ? (
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin opacity-50" />
                ) : results.length > 0 ? (
                    <p className="text-sm text-text-muted border-t border-border-subtle w-full max-w-md mx-auto pt-6 text-center">
                        End of results
                    </p>
                ) : null}
            </div>
        </div>
    );
};

export default SearchResults;
