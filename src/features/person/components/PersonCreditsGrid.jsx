import { useState } from 'react';
import MovieCard from '../../movies/components/MovieCard';
import TvCard from '../../tvShows/components/TvCard';

const PersonCreditsGrid = ({ credits }) => {
    const [filter, setFilter] = useState('all'); // 'all', 'movie', 'tv'

    if (!credits || credits.length === 0) return null;

    // Filter and sort by popularity (descending) so their famous works appear first
    const sortedCredits = [...credits].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));

    const displayedCredits = sortedCredits.filter((credit) => {
        if (filter === 'all') return true;
        return credit.media_type === filter;
    });

    // Counts
    const counts = credits.reduce(
        (acc, item) => {
            if (item.media_type === 'movie') acc.movie++;
            if (item.media_type === 'tv') acc.tv++;
            acc.all++;
            return acc;
        },
        { all: 0, movie: 0, tv: 0 }
    );

    return (
        <section className="container mx-auto px-4 md:px-8 py-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <h2 className="text-2xl font-bold border-l-4 border-primary pl-3">
                    Known For
                </h2>

                {/* Filters */}
                <div className="flex bg-bg-surface rounded-full p-1 border border-border-subtle self-start">
                    {['all', 'movie', 'tv'].map((type) => {
                        if (type !== 'all' && counts[type] === 0) return null;
                        
                        const labels = {
                            all: `All (${counts.all})`,
                            movie: `Movies (${counts.movie})`,
                            tv: `TV Shows (${counts.tv})`,
                        };

                        return (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                    filter === type
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover'
                                }`}
                            >
                                {labels[type]}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {displayedCredits.map((credit) => {
                    const key = `${credit.media_type}-${credit.id}-${credit.credit_id}`;
                    
                    if (credit.media_type === 'movie') {
                        return <MovieCard key={key} movie={credit} />;
                    } else if (credit.media_type === 'tv') {
                        return <TvCard key={key} show={credit} />;
                    }
                    return null;
                })}
            </div>
            
            {displayedCredits.length === 0 && (
                <p className="text-center text-text-muted py-10">No credits found for this category.</p>
            )}
        </section>
    );
};

export default PersonCreditsGrid;
