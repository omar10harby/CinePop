import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSearchResults, clearSearch } from '../features/search/searchSlice';
import SearchBar from '../features/search/components/SearchBar';
import SearchFilter from '../features/search/components/SearchFilter';
import SearchResults from '../features/search/components/SearchResults';

const Search = () => {
    const dispatch = useDispatch();
    const { query, results, page, totalPages, status, filter } = useSelector((state) => state.search);

    // Initial load / cleanup
    useEffect(() => {
        document.title = 'Search — CinePop';
        return () => {
            dispatch(clearSearch());
        };
    }, [dispatch]);

    // Fetch results on query or page change
    useEffect(() => {
        if (query.trim()) {
            dispatch(fetchSearchResults({ query, page }));
        }
    }, [query, page, dispatch]);

    const handleLoadMore = useCallback(() => {
        if (status === 'loading') return;
        // The Redux action inside component or slice handles page tracking
        // But since dispatch(fetchSearchResults) takes `page`, we rely on local Redux state
        // Actually, we should trigger a new fetch with page + 1
        dispatch(fetchSearchResults({ query, page: page + 1 }));
    }, [dispatch, query, page, status]);

    // Apply client-side filtering based on media_type
    const filteredResults = results.filter((item) => {
        if (filter === 'all') return true;
        return item.media_type === filter;
    });

    const isLoading = status === 'loading';
    const hasMore = page < totalPages;

    return (
        <div className="pt-28 pb-16 px-4 md:px-8 container mx-auto min-h-screen">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary mb-6 text-center">
                    What are you looking for?
                </h1>
                <SearchBar />
            </div>

            {query && results.length > 0 && (
                <>
                    <SearchFilter />
                    <SearchResults 
                        results={filteredResults}
                        isLoading={isLoading}
                        hasMore={hasMore && filter === 'all'} // Only allow load more on 'all' filter to avoid complex logic, or allow it and accept new data comes in unfiltered
                        onLoadMore={handleLoadMore}
                    />
                </>
            )}

            {query && results.length === 0 && !isLoading && status === 'succeeded' && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p className="text-text-secondary text-lg">No results found for "{query}"</p>
                    <p className="text-text-muted text-sm mt-1">
                        Try checking your spelling or using different keywords
                    </p>
                </div>
            )}

            {!query && (
                <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
                    <div className="w-24 h-24 mb-6 rounded-full bg-bg-surface border border-border-subtle flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <p className="text-text-secondary text-lg">Find your favorite movies, TV shows, and actors</p>
                </div>
            )}
        </div>
    );
};

export default Search;
