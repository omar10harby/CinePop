import SkeletonCard from './SkeletonCard';

const SkeletonSlider = () => {
    return (
        <div className="flex flex-col gap-4 animate-pulse">
            <div className="container mx-auto px-4 md:px-8">
                <div className="h-8 w-48 bg-slate-200/50 dark:bg-slate-800/50 rounded-md border-l-4 border-primary/30"></div>
            </div>
            
            <div className="flex gap-4 overflow-hidden px-4 md:px-8">
                {Array(6).fill(0).map((_, i) => (
                    <div key={i} className="min-w-[160px] md:min-w-[200px] aspect-[2/3]">
                        <SkeletonCard />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkeletonSlider;
