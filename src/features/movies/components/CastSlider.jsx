import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useId } from 'react';
import { imageBaseUrl } from '../../../services/api';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

const CastSlider = ({ cast }) => {
    const uid = useId();
    const prevId = `cast-prev-${uid}`;
    const nextId = `cast-next-${uid}`;

    if (!cast || cast.length === 0) return null;

    return (
        <section className="relative">
            {/* Header */}
            <div className="flex items-center justify-between px-4 md:px-8 mb-4">
                <h2 className="text-xl md:text-2xl font-bold border-l-4 border-primary pl-3">Cast</h2>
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
                className="px-4 md:px-8"
            >
                {cast.slice(0, 20).map((person) => (
                    <SwiperSlide key={person.credit_id} className="!w-[110px] md:!w-[130px]">
                        <Link
                            to={`/person/${person.id}`}
                            className="group flex flex-col items-center gap-2"
                        >
                            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-bg-surface border-2 border-border-subtle group-hover:border-primary transition-colors">
                                <img
                                    src={
                                        person.profile_path
                                            ? `${imageBaseUrl}w185${person.profile_path}`
                                            : `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='185' height='278' viewBox='0 0 185 278'%3E%3Crect fill='%23374151' width='185' height='278'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='14' font-family='sans-serif'%3ENo Photo%3C/text%3E%3C/svg%3E`
                                    }
                                    alt={person.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="text-center w-full">
                                <p className="text-xs md:text-sm font-medium text-text-primary truncate group-hover:text-primary transition-colors">
                                    {person.name}
                                </p>
                                <p className="text-[10px] md:text-xs text-text-muted truncate">
                                    {person.character}
                                </p>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default CastSlider;
