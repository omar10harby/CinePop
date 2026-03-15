import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchDiscoverMovies,
    fetchGenres,
    clearDiscover,
} from '../features/movies/moviesSlice';
import GenreFilter from '../features/movies/components/GenreFilter';
import SortDropdown from '../features/movies/components/SortDropdown';
import MovieGrid from '../features/movies/components/MovieGrid';

const Movies = () => {
    const dispatch = useDispatch();
    const {
        genres,
        discoverResults,
        discoverPage,
        discoverTotalPages,
        discoverStatus,
    } = useSelector((state) => state.movies);

    const [selectedGenre, setSelectedGenre] = useState(null);
    const [sortBy, setSortBy] = useState('popularity.desc');

    // Fetch genres once
    useEffect(() => {
        document.title = 'Movies — CinePop';
        if (genres.length === 0) {
            dispatch(fetchGenres());
        }
        return () => { document.title = 'CinePop'; };
    }, [dispatch, genres.length]);

    // Fetch movies whenever genre or sort changes
    useEffect(() => {
        dispatch(clearDiscover());
        dispatch(
            fetchDiscoverMovies({ genreId: selectedGenre, sortBy, page: 1 })
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [dispatch, selectedGenre, sortBy]);

    const handleLoadMore = useCallback(() => {
        if (discoverStatus === 'loading') return;
        dispatch(
            fetchDiscoverMovies({
                genreId: selectedGenre,
                sortBy,
                page: discoverPage + 1,
            })
        );
    }, [dispatch, selectedGenre, sortBy, discoverPage, discoverStatus]);

    const handleGenreSelect = (genreId) => {
        setSelectedGenre(genreId);
    };

    const handleSortChange = (value) => {
        setSortBy(value);
    };

    return (
        <div className="pt-28 pb-16 px-4 md:px-8 container mx-auto">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
                    Explore Movies
                </h1>
                <p className="text-text-muted text-sm md:text-base">
                    Discover thousands of movies — filter by genre and sort to find your next watch.
                </p>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="flex-1 min-w-0">
                    <GenreFilter
                        genres={genres}
                        selectedGenre={selectedGenre}
                        onSelect={handleGenreSelect}
                    />
                </div>
                <div className="shrink-0">
                    <SortDropdown value={sortBy} onChange={handleSortChange} />
                </div>
            </div>

            {/* Movie Grid */}
            <MovieGrid
                movies={discoverResults}
                isLoading={discoverStatus === 'loading'}
                hasMore={discoverPage < discoverTotalPages}
                onLoadMore={handleLoadMore}
            />
        </div>
    );
};

export default Movies;
