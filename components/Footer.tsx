export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 py-8">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
            </div>
        </footer>
    );
}
