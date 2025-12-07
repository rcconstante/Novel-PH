import { chapters } from './chapters';

export interface Novel {
    id: number;
    title: string;
    image: string;
    rating: number;
    author: string;
    description: string;
    genres: string[];
    status: string;
    views: string;
    chapters: number; // Count
}

export const novels: Novel[] = [
    {
        id: 1,
        title: "ANG SAMPUNG NAPILI",
        image: "https://i.ibb.co/4wf0RPcJ/unnamed-1.jpg",
        rating: 9.8,
        author: "Unknown",
        description: `Sampung estudyante. Isang misteryosong scholarship. Isang portal na magdadala sa kanila sa hindi inaasahang kapalaran. Habang bumagsak ang mga kasama nila, isang tanong lamang ang umiikot sa kanilang isipan: paano sila makakaligtas?

"ANG SAMPUNG NAPILI" ay isang dark fantasy thriller na naglalaman ng mga elemento ng mystery, supernatural, at akademikong intriga. Sinusundan nito ang kuwento ng sampung mga nanalo sa isang scholarship program na hindi nila inaasahan na may nakatagong katotohanan.

Sa pamamagitan ng isang portal na nag-uugnay sa kanilang tunay na mundo at isang misteryosong realm, ang mga estudyante ay makakaharap sa mga hamon na susubukin ang kanilang determinasyon at pagkakaisa. Pero ang tunay na tanong ay: sino lang sa kanila ang tunay na napili?`,
        genres: ["Horror", "Mystery", "Thriller", "School Life", "Psychological"],
        status: "Ongoing",
        views: "1.2M",
        chapters: chapters.length
    }
];
