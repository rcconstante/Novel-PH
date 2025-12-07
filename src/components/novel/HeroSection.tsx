import { Star, Bookmark, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
    return (
        <div className="relative bg-brand-card overflow-hidden rounded-xl mb-8">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-brand-purple/20 to-transparent pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row p-6 md:p-8 gap-8 items-center md:items-start">
                <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        <span className="text-yellow-500 font-bold text-lg">9.8</span>
                        <span className="text-brand-purple font-semibold bg-brand-purple/10 px-2 py-0.5 rounded text-xs">NOVEL</span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                        ANG SAMPUNG NAPILI
                    </h1>

                    <div className="text-gray-400 text-sm font-medium">
                        Horror, Mystery, Thriller, School Life, Psychological
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-white font-bold uppercase text-sm">Summary</h3>
                        <p className="text-gray-400 text-sm line-clamp-3 md:line-clamp-4 leading-relaxed">
                            Sampung estudyante. Isang misteryosong scholarship. Isang portal na magdadala sa kanila sa hindi inaasahang kapalaran. Habang bumagsak ang mga kasama nila, isang tanong lamang ang umiikot sa kanilang isipan: paano sila makakaligtas?
                        </p>
                    </div>

                    <div className="pt-4 flex flex-wrap gap-3">
                        <Link
                            to="/novel/1"
                            className="flex items-center gap-2 px-6 py-2.5 bg-brand-purple hover:bg-brand-accent text-white rounded-lg font-semibold transition-colors"
                        >
                            <BookOpen className="w-4 h-4" />
                            Read Now
                        </Link>
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-brand-hover hover:bg-white/10 text-white rounded-lg font-semibold transition-colors">
                            <Bookmark className="w-4 h-4" />
                            Bookmark
                        </button>
                    </div>
                </div>

                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/10">
                        <img
                            src="https://i.ibb.co/4wf0RPcJ/unnamed-1.jpg"
                            alt="Cover"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />
        </div>
    );
}
