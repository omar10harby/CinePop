const SkeletonHero = () => {
    return (
        <div className="relative w-full h-[60vh] md:h-[80vh] lg:h-[90vh] max-h-[900px] overflow-hidden bg-bg-surface animate-pulse">
            <div className="absolute inset-0 bg-slate-200/50 dark:bg-slate-800/50"></div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/60 to-transparent flex flex-col justify-end">
                <div className="container mx-auto px-4 md:px-8 pb-16 md:pb-24 lg:pb-32 w-full max-w-4xl">
                    <div className="h-6 w-32 bg-slate-300/50 dark:bg-slate-700/50 rounded-md mb-4"></div>
                    <div className="h-12 md:h-20 w-3/4 bg-slate-300/50 dark:bg-slate-700/50 rounded-lg mb-4"></div>
                    
                    <div className="flex items-center gap-4 text-sm md:text-base font-medium mb-6">
                        <div className="h-5 w-24 bg-slate-300/50 dark:bg-slate-700/50 rounded-md"></div>
                        <div className="h-5 w-16 bg-slate-300/50 dark:bg-slate-700/50 rounded-md"></div>
                    </div>
                    
                    <div className="space-y-2 mb-8 max-w-2xl">
                        <div className="h-4 w-full bg-slate-300/50 dark:bg-slate-700/50 rounded"></div>
                        <div className="h-4 w-5/6 bg-slate-300/50 dark:bg-slate-700/50 rounded"></div>
                        <div className="h-4 w-4/6 bg-slate-300/50 dark:bg-slate-700/50 rounded"></div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="h-12 w-32 bg-slate-300/50 dark:bg-slate-700/50 rounded-full"></div>
                        <div className="h-12 w-48 bg-slate-300/50 dark:bg-slate-700/50 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonHero;
