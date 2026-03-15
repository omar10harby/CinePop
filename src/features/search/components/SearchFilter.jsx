import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../searchSlice';

const filters = [
    { id: 'all', label: 'All Results' },
    { id: 'movie', label: 'Movies' },
    { id: 'tv', label: 'TV Shows' },
    { id: 'person', label: 'People' },
];

const SearchFilter = () => {
    const dispatch = useDispatch();
    const { filter, results } = useSelector((state) => state.search);

    try {
        // Count occurrences for each media type
        const counts = results.reduce(
            (acc, item) => {
                if (item.media_type === 'movie') acc.movie++;
                if (item.media_type === 'tv') acc.tv++;
                if (item.media_type === 'person') acc.person++;
                acc.all++;
                return acc;
            },
            { all: 0, movie: 0, tv: 0, person: 0 }
        );

        if (results.length === 0) return null;

        return (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                {filters.map((f) => (
                    <button
                        key={f.id}
                        onClick={() => dispatch(setFilter(f.id))}
                        // Disable click if there are no results for this specific filter (except 'all')
                        disabled={f.id !== 'all' && counts[f.id] === 0}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                            filter === f.id
                                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                                : 'bg-bg-surface text-text-secondary border-border-subtle hover:bg-bg-surface-hover hover:text-text-primary disabled:opacity-30 disabled:hover:bg-bg-surface disabled:hover:text-text-secondary disabled:cursor-not-allowed'
                        }`}
                    >
                        {f.label} 
                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === f.id ? 'bg-white/20' : 'bg-black/10 dark:bg-white/10'}`}>
                            {counts[f.id]}
                        </span>
                    </button>
                ))}
            </div>
        );
    } catch (e) {
        console.error('SearchFilter Crash:', e);
        return <div className="text-red-500 font-bold p-4 bg-red-900/50 rounded-lg">SearchFilter Error: {e.message}</div>;
    }
};

export default SearchFilter;
