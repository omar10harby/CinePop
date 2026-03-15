import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Film } from 'lucide-react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

const NotFound = () => {
    useEffect(() => {
        document.title = '404 — Page Not Found | CinePop';
        return () => { document.title = 'CinePop'; };
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <motion.div 
                className="text-center relative z-10 max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Big 404 */}
                <motion.div 
                    className="mb-8"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h1 className="text-[10rem] md:text-[14rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-600/40 to-slate-800/20 leading-none select-none">
                        404
                    </h1>
                </motion.div>

                {/* Icon */}
                <motion.div
                    className="flex justify-center mb-6 -mt-12"
                    initial={{ opacity: 0, rotate: -20 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                >
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-600/20 border border-primary/30 flex items-center justify-center shadow-xl shadow-primary/10">
                        <Film size={36} className="text-primary" />
                    </div>
                </motion.div>

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
                        Scene Not Found
                    </h2>
                    <p className="text-text-muted text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed">
                        Looks like this scene was cut from the final edit. 
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                </motion.div>

                {/* Action buttons */}
                <motion.div 
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Link
                        to="/"
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-surface/80 font-medium transition-all duration-300"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default NotFound;
