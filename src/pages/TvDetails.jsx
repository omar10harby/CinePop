import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTvDetails, clearSelectedShow } from '../features/tvShows/tvShowsSlice';
import TvDetailsHero from '../features/tvShows/components/TvDetailsHero';
import CastSlider from '../features/movies/components/CastSlider';
import TrailerModal from '../features/movies/components/TrailerModal';
import TvSlider from '../features/tvShows/components/TvSlider';
import BackButton from '../ui/BackButton';
import SkeletonHero from '../ui/SkeletonHero';
import SkeletonSlider from '../ui/SkeletonSlider';
import toast from 'react-hot-toast';

const TvDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { selectedShow: show, detailsStatus, detailsError } = useSelector((state) => state.tvShows);
    const [showTrailer, setShowTrailer] = useState(false);

    useEffect(() => {
        dispatch(fetchTvDetails(id));
    }, [id, dispatch]);

    useEffect(() => {
        if (detailsStatus === 'failed' && detailsError) {
            toast.error(detailsError);
        }
    }, [detailsStatus, detailsError]);

    // Dynamic SEO title
    useEffect(() => {
        if (show) {
            document.title = `${show.name} — CinePop`;
        }
        return () => { document.title = 'CinePop'; };
    }, [show]);

    if (detailsStatus === 'loading') {
        return (
            <div className="pb-20 flex flex-col gap-12">
                <SkeletonHero />
                <div className="flex flex-col gap-12 -mt-10 md:-mt-20 relative z-30">
                    <SkeletonSlider />
                </div>
            </div>
        );
    }

    if (detailsStatus === 'failed') {
        return (
            <div className="min-h-screen flex items-center justify-center text-center px-4">
                <div>
                    <h2 className="text-2xl font-bold text-primary mb-2">Oops! Something went wrong</h2>
                    <p className="text-text-muted">{detailsError}</p>
                </div>
            </div>
        );
    }

    if (!show) return null;

    // Find trailer
    const trailer = show.videos?.results?.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || show.videos?.results?.[0];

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

            <TvDetailsHero
                show={show}
                onPlayTrailer={() => trailer && setShowTrailer(true)}
            />

            {/* Cast & Related */}
            <div className="mt-8 flex flex-col gap-8">
                <CastSlider cast={show.credits?.cast} />

                {/* Similar Shows */}
                {show.similar?.results?.length > 0 && (
                    <TvSlider title="Similar Shows" shows={show.similar.results} />
                )}

                {/* Recommendations */}
                {show.recommendations?.results?.length > 0 && (
                    <TvSlider title="Recommendations" shows={show.recommendations.results} />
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

export default TvDetails;
