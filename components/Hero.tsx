export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-16">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                    Creative Developer
                </h1>
                <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
                    Building digital experiences that blend design and technology.
                </p>
                <a href="#projects" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 inline-block">
                    View Work
                </a>
            </div>
        </section>
    );
}
