import { Link } from 'react-router-dom';
import { Film, Github, Twitter, Instagram } from 'lucide-react';
import LogoSVG from './LogoSVG';

const Footer = () => {
    return (
        <footer className="bg-bg-surface backdrop-blur-sm border-t border-border-subtle pt-12 pb-8 mt-auto">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
                    {/* Brand */}
                    <div className="flex flex-col items-center md:items-start gap-4 max-w-sm text-center md:text-left">
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                            <LogoSVG className="w-8 h-8" />
                            <span>CinePop</span>
                        </Link>
                        <p className="text-text-muted text-sm leading-relaxed">
                            Your ultimate destination for movies and TV shows. Discover, track, and explore thousands of titles.
                        </p>
                    </div>

                    {/* TMDB Attribution */}
                    <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
                        <span className="text-text-muted text-sm font-medium">Powered by</span>
                        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">
                            <img src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg" alt="TMDB Logo" className="h-4" />
                        </a>
                        <p className="text-xs text-text-muted mt-2 max-w-xs">
                            This product uses the TMDB API but is not endorsed or certified by TMDB.
                        </p>
                    </div>
                </div>

                {/* Social & Legal */}
                <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-sm">
                    <p>&copy; {new Date().getFullYear()} CinePop. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="hover:text-primary transition-colors"><Github size={18} /></a>
                        <a href="#" className="hover:text-primary transition-colors"><Twitter size={18} /></a>
                        <a href="#" className="hover:text-primary transition-colors"><Instagram size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
