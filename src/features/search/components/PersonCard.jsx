import { Link } from 'react-router-dom';
import { User, Image as ImageIcon } from 'lucide-react';
import { imageBaseUrl } from '../../../services/api';

const PersonCard = ({ person }) => {
    return (
        <Link to={`/person/${person.id}`} className="group/card flex flex-col gap-2">
            <div className="relative overflow-hidden rounded-xl aspect-[2/3] bg-bg-surface flex items-center justify-center">
                {person.profile_path ? (
                    <img
                        src={`${imageBaseUrl}w500${person.profile_path}`}
                        alt={person.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="text-text-muted flex flex-col items-center">
                        <User size={48} />
                    </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base/90 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
            </div>
            
            <div className="flex flex-col gap-0.5 px-0.5 text-center">
                <h3 className="font-semibold text-sm truncate text-text-primary group-hover/card:text-primary transition-colors">
                    {person.name}
                </h3>
                <span className="text-xs text-text-secondary truncate">
                    {person.known_for_department}
                </span>
            </div>
        </Link>
    );
};

export default PersonCard;
