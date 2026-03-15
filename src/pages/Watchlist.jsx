import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectWatchlistItems } from '../features/watchlist/watchlistSlice';
import MovieCard from '../features/movies/components/MovieCard';
import TvCard from '../features/tvShows/components/TvCard';
import { Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

const Watchlist = () => {
    const items = useSelector(selectWatchlistItems);

    useEffect(() => {
        document.title = 'My Watchlist — CinePop';
        return () => { document.title = 'CinePop'; };
    }, []);

    return (
        <div className="pt-28 pb-16 px-4 md:px-8 container mx-auto min-h-screen">
            <div className="flex items-center gap-3 mb-10">
                <Bookmark size={32} className="text-primary" />
                <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-secondary">
                    My Watchlist
                </h1>
            </div>

            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center opacity-70 bg-bg-surface/30 rounded-3xl border border-border-subtle backdrop-blur-sm">
                    <div className="w-24 h-24 mb-6 rounded-full bg-bg-surface border border-border-medium flex items-center justify-center">
                        <Bookmark size={40} className="text-text-muted" />
                    </div>
                    <h2 className="text-2xl font-semibold text-text-primary mb-2">Your watchlist is empty</h2>
                    <p className="text-text-secondary max-w-sm">
                        Save movies and TV shows to keep track of what you want to watch next.
                    </p>
                </div>
            ) : (
                <motion.div 
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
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
                    {items.map((item) => {
                        const key = `${item.media_type}-${item.id}`;
                        let CardContent = null;
                        
                        if (item.media_type === 'movie') {
                            CardContent = <MovieCard movie={item} />;
                        } else if (item.media_type === 'tv') {
                            CardContent = <TvCard show={item} />;
                        }
                        
                        return CardContent ? (
                            <motion.div key={key} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                                {CardContent}
                            </motion.div>
                        ) : null;
                    })}
                </motion.div>
            )}
        </div>
    );
};

export default Watchlist;
