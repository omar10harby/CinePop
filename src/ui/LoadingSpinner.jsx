import { Film } from 'lucide-react';

const LoadingSpinner = ({ fullScreen = true }) => {
    const containerClass = fullScreen
        ? 'min-h-screen flex flex-col items-center justify-center gap-6'
        : 'flex flex-col items-center justify-center gap-6 py-20';

    return (
        <div className={containerClass}>
            {/* Animated spinning ring */}
            <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-black/10 dark:border-white/10" />
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Film size={24} className="text-primary animate-pulse" />
                </div>
            </div>
            <span className="text-sm font-medium text-text-muted tracking-wide animate-pulse">
                Loading...
            </span>
        </div>
    );
};

export default LoadingSpinner;
