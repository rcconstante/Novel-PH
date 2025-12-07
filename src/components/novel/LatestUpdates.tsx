import LatestUpdateCard from './LatestUpdateCard';

const MOCK_NOVEL = {
    id: 1,
    title: "ANG SAMPUNG NAPILI",
    image: "https://i.ibb.co/4wf0RPcJ/unnamed-1.jpg",
};

export default function LatestUpdates() {
    const updates = Array(6).fill(MOCK_NOVEL);

    return (
        <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white border-l-4 border-brand-purple pl-3">
                    Latest Updates
                </h2>
                <button className="text-xs font-bold text-white bg-brand-purple px-3 py-1.5 rounded uppercase hover:bg-brand-accent transition-colors">
                    View All
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {updates.map((novel, idx) => (
                    <LatestUpdateCard
                        key={idx}
                        {...novel}
                        title={idx === 0 ? novel.title : `${novel.title} - Reupload ${idx}`}
                    />
                ))}
            </div>
        </div>
    );
}
