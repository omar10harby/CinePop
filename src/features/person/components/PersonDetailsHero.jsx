import { MapPin, Calendar, Briefcase, User as UserIcon } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';

const PersonDetailsHero = ({ person }) => {
    // Format dates
    const formatDate = (dateString) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="relative w-full pt-32 pb-16">
            {/* Subtle background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
                    {/* Profile Image */}
                    <div className="w-48 h-72 md:w-64 md:h-96 lg:w-80 lg:h-[480px] shrink-0 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-2xl border border-border-medium bg-bg-surface flex items-center justify-center relative group">
                        {person.profile_path ? (
                            <>
                                <img
                                    src={`${imageBaseUrl}w500${person.profile_path}`}
                                    alt={person.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent opacity-60" />
                            </>
                        ) : (
                            <UserIcon size={64} className="text-text-muted" />
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-6 flex-1 w-full text-center md:text-left">
                        <div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-text-secondary">
                                {person.name}
                            </h1>
                            <p className="text-primary mt-2 text-lg font-medium tracking-wide">
                                {person.known_for_department}
                            </p>
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-sm text-text-secondary">
                            {person.birthday && (
                                <div className="flex items-center gap-2 bg-bg-surface px-4 py-2 rounded-full border border-border-subtle shadow-sm">
                                    <Calendar size={16} className="text-primary-light" />
                                    <span>{formatDate(person.birthday)}</span>
                                </div>
                            )}
                            {person.deathday && (
                                <div className="flex items-center gap-2 bg-bg-surface px-4 py-2 rounded-full border border-border-subtle shadow-sm opacity-80">
                                    <span className="text-text-muted">Died:</span>
                                    <span>{formatDate(person.deathday)}</span>
                                </div>
                            )}
                            {person.place_of_birth && (
                                <div className="flex items-center gap-2 bg-bg-surface px-4 py-2 rounded-full border border-border-subtle shadow-sm">
                                    <MapPin size={16} className="text-primary-light" />
                                    <span className="max-w-[200px] truncate">{person.place_of_birth}</span>
                                </div>
                            )}
                            {person.known_for_department && (
                                <div className="flex items-center gap-2 bg-bg-surface px-4 py-2 rounded-full border border-border-subtle shadow-sm">
                                    <Briefcase size={16} className="text-primary-light" />
                                    <span>{person.known_for_department}</span>
                                </div>
                            )}
                        </div>

                        {/* Biography */}
                        {person.biography && (
                            <div className="mt-2">
                                <h3 className="text-xl font-bold mb-3 border-l-4 border-primary pl-3 bg-gradient-to-r from-bg-surface/50 to-transparent py-1">
                                    Biography
                                </h3>
                                <div className="text-text-secondary leading-relaxed text-sm md:text-base space-y-4 max-w-4xl">
                                    {person.biography.split('\n\n').map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonDetailsHero;
