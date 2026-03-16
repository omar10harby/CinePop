import { Link, NavLink } from 'react-router-dom';
import { Search, Moon, Sun, Menu, X, Home, Clapperboard, Tv, Bookmark } from 'lucide-react';
import LogoSVG from './LogoSVG';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useTheme();
    const scrolledRef = useRef(false);
    const rafRef = useRef(null);

    const handleScroll = useCallback(() => {
        if (rafRef.current) return;
        rafRef.current = requestAnimationFrame(() => {
            const scrolled = window.scrollY > 50;
            if (scrolledRef.current !== scrolled) {
                scrolledRef.current = scrolled;
                setIsScrolled(scrolled);
            }
            rafRef.current = null;
        });
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [handleScroll]);

    // Lock body scroll when sidebar is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Movies', path: '/movies', icon: Clapperboard },
        { name: 'TV Shows', path: '/tv', icon: Tv },
        { name: 'Watchlist', path: '/watchlist', icon: Bookmark },
    ];

    const getNavLinkClass = ({ isActive }) =>
        `transition-colors duration-200 hover:text-primary ${isActive ? 'text-primary font-semibold' : 'text-text-secondary'}`;

    return (
        <>
            <nav
                className={`fixed w-full z-50 will-change-transform transition-[background-color,padding,border-color] duration-300 ease-out ${isScrolled ? 'bg-bg-base/95 shadow-lg border-b border-border-subtle py-3' : 'bg-transparent border-b border-transparent py-5'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent group">
                        <LogoSVG className="w-8 h-8" />
                        <span className="tracking-tight">CinePop</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        {navLinks.map((link) => (
                            <NavLink key={link.name} to={link.path} className={getNavLinkClass}>
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 text-text-secondary">
                        <Link to="/search" className="hover:text-primary transition-colors">
                            <Search size={20} />
                        </Link>

                        <button
                            onClick={toggleTheme}
                            className="hover:text-primary transition-colors focus:outline-none"
                            aria-label="Toggle theme"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="md:hidden hover:text-primary transition-colors focus:outline-none"
                            onClick={() => setIsMobileMenuOpen(true)}
                            aria-label="Open navigation menu"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* ===== Mobile Sidebar Drawer ===== */}
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-[60] bg-bg-base/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Sidebar Panel */}
            <div
                className={`fixed top-0 right-0 z-[70] h-full w-72 bg-bg-base/95 backdrop-blur-xl border-l border-border-medium rounded-l-2xl shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border-subtle">
                    <Link
                        to="/"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent"
                    >
                        <LogoSVG className="w-6 h-6" />
                        <span>CinePop</span>
                    </Link>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-text-muted hover:text-primary transition-colors focus:outline-none"
                        aria-label="Close navigation menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Sidebar Links */}
                <div className="flex flex-col gap-2 px-4 py-6">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-primary/15 text-primary font-semibold border border-primary/20'
                                        : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary'
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {link.name}
                            </NavLink>
                        );
                    })}
                </div>

                {/* Sidebar Footer */}
                <div className="absolute bottom-0 left-0 w-full px-6 py-6 border-t border-border-subtle">
                    <p className="text-xs text-text-muted text-center">&copy; {new Date().getFullYear()} CinePop</p>
                </div>
            </div>
        </>
    );
};

export default Navbar;
