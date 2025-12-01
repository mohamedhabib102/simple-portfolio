import Image from 'next/image';

interface ProjectProps {
    title: string;
    description: string;
    tags: string[];
    image?: string;
}

export default function ProjectCard({ title, description, tags, image }: ProjectProps) {
    return (
        <div className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20">
            <div className="relative h-64 w-full overflow-hidden bg-gray-800">
                {/* Placeholder gradient if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-105 transition-transform duration-500" />
                {image && (
                    <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-gray-400 mb-4">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full text-sm bg-white/5 text-gray-300 border border-white/10">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
