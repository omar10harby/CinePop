import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, clearSelectedMovie } from '../features/movies/moviesSlice';
import MovieDetailsHero from '../features/movies/components/MovieDetailsHero';
import CastSlider from '../features/movies/components/CastSlider';
import TrailerModal from '../features/movies/components/TrailerModal';
import MovieSlider from '../features/movies/components/MovieSlider';
import BackButton from '../ui/BackButton';
import SkeletonHero from '../ui/SkeletonHero';
import SkeletonSlider from '../ui/SkeletonSlider';
import toast from 'react-hot-toast';

const MovieDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { selectedMovie: movie, movieDetailsStatus, movieDetailsError } = useSelector((state) => state.movies);
    const [showTrailer, setShowTrailer] = useState(false);

    useEffect(() => {
        dispatch(fetchMovieDetails(id));
    }, [id, dispatch]);

    useEffect(() => {
        if (movieDetailsStatus === 'failed' && movieDetailsError) {
            toast.error(movieDetailsError);
        }
    }, [movieDetailsStatus, movieDetailsError]);

    // Dynamic SEO title
    useEffect(() => {
        if (movie) {
            document.title = `${movie.title} — CinePop`;
        }
        return () => { document.title = 'CinePop'; };
    }, [movie]);

    if (movieDetailsStatus === 'loading') {
        return (
            <div className="pb-20 flex flex-col gap-12">
                <SkeletonHero />
                <div className="flex flex-col gap-12 -mt-10 md:-mt-20 relative z-30">
                    <SkeletonSlider />
                </div>
            </div>
        );
    }

    if (movieDetailsStatus === 'failed') {
        return (
            <div className="min-h-screen flex items-center justify-center text-center px-4">
                <div>
                    <h2 className="text-2xl font-bold text-primary mb-2">Oops! Something went wrong</h2>
                    <p className="text-text-muted">{movieDetailsError}</p>
                </div>
            </div>
        );
    }

    if (!movie) return null;

    // Find trailer
    const trailer = movie.videos?.results?.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || movie.videos?.results?.[0];

    return (
        <div className="pb-20 relative">
            {/* Back Button */}
            <div className="absolute top-20 w-full z-30">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="inline-block mb-4 pt-2">
                        <BackButton />
                    </div>
                </div>
            </div>

            <MovieDetailsHero
                movie={movie}
                onPlayTrailer={() => trailer && setShowTrailer(true)}
            />

            {/* Cast */}
            <div className="mt-8 flex flex-col gap-8">
                <CastSlider cast={movie.credits?.cast} />

                {/* Similar Movies */}
                {movie.similar?.results?.length > 0 && (
                    <MovieSlider title="Similar Movies" movies={movie.similar.results} />
                )}

                {/* Recommendations */}
                {movie.recommendations?.results?.length > 0 && (
                    <MovieSlider title="Recommendations" movies={movie.recommendations.results} />
                )}
            </div>

            {/* Trailer Modal */}
            {showTrailer && trailer && (
                <TrailerModal
                    videoKey={trailer.key}
                    onClose={() => setShowTrailer(false)}
                />
            )}
        </div>
    );
};

export default MovieDetails;
