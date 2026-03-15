import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPersonDetails, clearPersonDetails } from '../features/person/personSlice';
import PersonDetailsHero from '../features/person/components/PersonDetailsHero';
import PersonCreditsGrid from '../features/person/components/PersonCreditsGrid';
import BackButton from '../ui/BackButton';
import SkeletonHero from '../ui/SkeletonHero';
import SkeletonCard from '../ui/SkeletonCard';
import toast from 'react-hot-toast';

const PersonDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { details: person, status, error } = useSelector((state) => state.person);

    useEffect(() => {
        dispatch(fetchPersonDetails(id));
    }, [id, dispatch]);

    useEffect(() => {
        if (status === 'failed' && error) {
            toast.error(error);
        }
    }, [status, error]);

    // Dynamic SEO title
    useEffect(() => {
        if (person) {
            document.title = `${person.name} — CinePop`;
        }
        return () => { document.title = 'CinePop'; };
    }, [person]);

    if (status === 'loading') {
        return (
            <div className="pb-20 min-h-screen flex flex-col pt-16 md:pt-0 relative">
                <SkeletonHero />
                <div className="container mx-auto px-4 md:px-8 mt-12">
                    <div className="h-8 w-48 bg-border-subtle rounded-md border-l-4 border-primary/30 mb-8 animate-pulse"></div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                        {Array(12).fill(0).map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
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

    if (!person) return null;

    return (
        <div className="pb-20 min-h-screen flex flex-col pt-16 md:pt-0 relative">
            {/* Back Button */}
            <div className="absolute top-20 w-full z-30">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="inline-block mb-4 pt-2">
                        <BackButton />
                    </div>
                </div>
            </div>

            <PersonDetailsHero person={person} />
            <div className="flex-1 mt-8">
                <PersonCreditsGrid credits={person.combined_credits?.cast} />
            </div>
        </div>
    );
};

export default PersonDetails;
