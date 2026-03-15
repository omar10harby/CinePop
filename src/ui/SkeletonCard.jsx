const SkeletonCard = () => {
    return (
        <div className="flex flex-col rounded-xl overflow-hidden bg-bg-surface border border-border-subtle animate-pulse min-h-[250px] aspect-[2/3]">
            {/* Image Placeholder */}
            <div className="w-full h-full bg-slate-200/50 dark:bg-slate-800/50"></div>
            
            {/* Optional text placeholders if we wanted to show them, but CinePop cards have text reveal on hover. 
                We will just keep a solid gradient-like shimmering block for the whole card to keep it clean, 
                or just a simple dark block to match the aspect ratio. */}
        </div>
    );
};

export default SkeletonCard;
