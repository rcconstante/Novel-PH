import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NovelCardProps {
    id: string | number;
    title: string;
    image: string;
    rating: number;
    latestChapter: number;
}

export default function NovelCard({ id, title, image, rating, latestChapter }: NovelCardProps) {
    return (
        <Link to={`/novel/${id}`} className="group block relative">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-3">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 z-20 bg-brand-purple text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                    MANHWA
                </div>
                <div className="absolute bottom-2 left-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-xs font-medium">Read Now</span>
                </div>
            </div>

            <h3 className="text-white font-bold text-sm mb-1 line-clamp-2 group-hover:text-brand-purple transition-colors">
                {title}
            </h3>

            <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Chapter {latestChapter}</span>
                <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span>{rating}</span>
                </div>
            </div>
        </Link>
    );
}
