import { useState } from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_NOVEL = {
    id: 1,
    title: "ANG SAMPUNG NAPILI",
    image: "https://i.ibb.co/4wf0RPcJ/unnamed-1.jpg",
    rating: 9.8,
    genres: ["Horror", "Mystery"]
};

export default function Sidebar() {
    const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'all'>('weekly');
    const items = Array(5).fill(MOCK_NOVEL);

    return (
        <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-brand-card rounded-xl p-4 mb-6">
                <h3 className="text-white font-bold mb-4">Popular</h3>

                <div className="flex bg-brand-dark rounded-lg p-1 mb-4">
                    {(['weekly', 'monthly', 'all'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 text-xs font-bold uppercase rounded-md transition-colors ${activeTab === tab
                                    ? 'bg-brand-purple text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    {items.map((item, idx) => (
                        <Link key={idx} to={`/novel/${item.id}`} className="flex gap-3 group">
                            <div className="relative w-16 aspect-[3/4] rounded overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                <div className={`absolute top-0 left-0 w-6 h-6 flex items-center justify-center text-xs font-bold text-white ${idx < 3 ? 'bg-brand-purple' : 'bg-gray-700'
                                    }`}>
                                    {idx + 1}
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4 className="text-white text-sm font-bold truncate group-hover:text-brand-purple transition-colors">
                                    {item.title}
                                </h4>
                                <p className="text-xs text-gray-500 mb-1">{item.genres.join(', ')}</p>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-3 h-3 ${i < 4 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`}
                                        />
                                    ))}
                                    <span className="text-xs text-gray-400 ml-1">{item.rating}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
