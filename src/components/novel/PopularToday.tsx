import NovelCard from './NovelCard';
import { novels } from '../../data/novels';

export default function PopularToday() {
    // Use the real novels data
    const featuredNovels = novels;

    return (
        <div className="mb-10">
            <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-brand-purple pl-3">
                Popular Today
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {featuredNovels.map((novel) => (
                    <NovelCard
                        key={novel.id}
                        {...novel}
                        latestChapter={novel.chapters} // Use the real chapter count
                    />
                ))}
            </div>
        </div>
    );
}
