import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = () => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors duration-200 mb-4"
            aria-label="Go back"
        >
            <span className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 group-hover:bg-black/10 dark:group-hover:bg-white/10 group-hover:border-black/20 dark:group-hover:border-white/20 transition-all duration-200">
                <ArrowLeft size={18} />
            </span>
            <span className="text-sm font-medium hidden sm:inline">Back</span>
        </button>
    );
};

export default BackButton;
