import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {
    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-primary">
                    Portfolio
                </Link>
                <nav className="hidden md:flex items-center space-x-8">
                    <Link href="#about" className="hover:text-primary transition-colors">About</Link>
                    <Link href="#projects" className="hover:text-primary transition-colors">Projects</Link>
                    <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
                    <ThemeToggle />
                </nav>
            </div>
        </header>
    );
}
