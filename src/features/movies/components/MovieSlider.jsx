import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId } from 'react';
import MovieCard from './MovieCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

const MovieSlider = ({ title, movies }) => {
    const uid = useId();
    const prevId = `prev-${uid}`;
    const nextId = `next-${uid}`;

    if (!movies || movies.length === 0) return null;

    return (
        <section className="relative">
            {/* Header */}
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between mb-4">
                <h2 className="text-xl md:text-2xl font-bold border-l-4 border-primary pl-3">
                    {title}
                </h2>

                {/* Desktop Navigation Arrows */}
                <div className="hidden md:flex items-center gap-2">
                    <button
                        id={prevId}
                        className="p-2 rounded-full bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-primary/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        id={nextId}
                        className="p-2 rounded-full bg-bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-primary/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Swiper */}
            <Swiper
                modules={[Navigation, FreeMode]}
                navigation={{
                    prevEl: `#${CSS.escape(prevId)}`,
                    nextEl: `#${CSS.escape(nextId)}`,
                }}
                freeMode={{ enabled: true, sticky: false }}
                spaceBetween={16}
                slidesPerView="auto"
                className="!overflow-hidden"
                style={{ paddingLeft: 'var(--slider-px)', paddingRight: 'var(--slider-px)' }}
            >
                {movies.map((movie) => (
                    <SwiperSlide key={movie.id} className="!w-[160px] md:!w-[200px]">
                        <MovieCard movie={movie} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default MovieSlider;
