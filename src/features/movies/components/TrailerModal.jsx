import { X } from 'lucide-react';
import { useEffect } from 'react';

const TrailerModal = ({ videoKey, onClose }) => {
    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    if (!videoKey) return null;

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-bg-base/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative z-10 w-[90vw] max-w-4xl aspect-video rounded-2xl overflow-hidden border border-border-medium shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-20 bg-bg-base/80 backdrop-blur-sm text-text-primary p-2 rounded-full hover:bg-primary transition-colors"
                >
                    <X size={20} />
                </button>
                <iframe
                    src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
                    title="Trailer"
                    className="w-full h-full"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                />
            </div>
        </div>
    );
};

export default TrailerModal;
