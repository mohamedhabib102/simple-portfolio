export default function Contact() {
    return (
        <section id="contact" className="py-20">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
                <p className="text-xl text-gray-400 mb-12">
                    Interested in working together? Feel free to reach out.
                </p>
                <a href="mailto:hello@example.com" className="text-2xl md:text-4xl font-bold text-primary hover:underline decoration-2 underline-offset-8">
                    hello@example.com
                </a>
            </div>
        </section>
    );
}
