import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";

export async function generateStaticParams() {
    return [
        { slug: 'video-editing' },
        { slug: 'content-writing' },
        { slug: 'development' },
        { slug: 'marketing' },
    ];
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const contentMap: Record<string, any> = {
        'video-editing': {
            title: 'Video Editing',
            desc: 'Cinematic storytelling that captures attention.',
            price: '$500',
            items: ['4K Grading', 'Sound Design', 'Motion Graphics', 'Youtube Optimization']
        },
        'content-writing': {
            title: 'Content Writing',
            desc: 'SEO-optimized copy that ranks and converts.',
            price: '$200',
            items: ['Blog Posts', 'Landing Pages', 'Email Newsletters', 'Whitepapers']
        },
        'development': {
            title: 'Development',
            desc: 'High-performance web applications tailored to your needs.',
            price: '$1500',
            items: ['Next.js / React', '3D WebGL', 'Headless CMS', 'E-commerce']
        },
        'marketing': {
            title: 'Marketing',
            desc: 'Data-driven strategies to scale your revenue.',
            price: '$1000',
            items: ['PPC Campaigns', 'Social Media Management', 'Analytics Setup', 'A/B Testing']
        }
    };

    const data = contentMap[slug] || { title: 'Service', desc: '', price: '0', items: [] };

    return (
        <div className="min-h-screen bg-neutral-900 pt-32 px-6 md:px-20 text-white">
            <Link href="/#services" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
                <ArrowLeft size={20} /> Back to Services
            </Link>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">{data.title}</h1>
                <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl">{data.desc}</p>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-bold mb-6">Deliverables</h3>
                        <ul className="space-y-4">
                            {data.items.map((item: string, i: number) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <CheckCircle size={18} className="text-cyan-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-8 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                        <span className="text-gray-400 mb-2">Starting at</span>
                        <span className="text-4xl font-bold text-white mb-6">{data.price}</span>
                        <button className="w-full py-4 bg-white text-black font-bold rounded-lg hover:scale-105 transition-transform">
                            Get a Quote
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
