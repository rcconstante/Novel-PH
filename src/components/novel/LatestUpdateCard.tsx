import { Link } from 'react-router-dom';

interface LatestUpdateCardProps {
    id: string | number;
    title: string;
    image: string;
}

export default function LatestUpdateCard({ id, title, image }: LatestUpdateCardProps) {
    // Mock chapters for the UI
    const chapters = [
        { num: 11, time: "1 hour ago" },
        { num: 10, time: "2 hours ago" },
        { num: 9, time: "5 hours ago" },
    ];

    return (
        <div className="flex gap-4 p-4 bg-brand-card rounded-xl hover:bg-brand-hover transition-colors border border-white/5">
            <Link to={`/novel/${id}`} className="flex-shrink-0 w-24 aspect-[3/4] rounded-lg overflow-hidden">
                <img src={image} alt={title} className="w-full h-full object-cover" />
            </Link>

            <div className="flex-1 min-w-0">
                <Link to={`/novel/${id}`}>
                    <h3 className="text-white font-bold text-base mb-3 truncate hover:text-brand-purple transition-colors">
                        {title}
                    </h3>
                </Link>

                <div className="space-y-2">
                    {chapters.map((chap, idx) => (
                        <Link
                            key={idx}
                            to={`/novel/${id}`}
                            className="flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple/50 group-hover:bg-brand-purple"></span>
                                <span className="text-gray-400 text-xs group-hover:text-white transition-colors">
                                    Chapter {chap.num}
                                </span>
                            </div>
                            <span className="text-gray-600 text-[10px]">{chap.time}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
