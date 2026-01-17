"use client";
import { Star } from "lucide-react";


export default function Testimonials() {
    const reviews = [
        { name: "John Doe", role: "CEO at TechFlow", text: "The 3D integration completely transformed our brand perception." },
        { name: "Sarah Smith", role: "Marketing Director", text: "Insane attention to detail. The scroll effects are silky smooth." },
        { name: "Mike Johnson", role: "Founder", text: "Best agency we've worked with. Delivered 2 weeks early." },
        { name: "Emily Chan", role: "Product Lead", text: "They just 'get' it. Minimal direction needed." },
        { name: "David Kim", role: "CTO", text: "Code quality is top notch. Performance is blazing fast." },
        { name: "Jessica Lee", role: "CMO", text: "A visual masterpiece. Conversions up 40%." },
    ];

    return (
        <section className="py-20 bg-black/40 backdrop-blur-sm overflow-hidden">
            <h2 className="text-center text-4xl font-bold mb-16 text-white">Client Love</h2>

            {/* Horizontal Scroller */}
            <div className="flex gap-8 animate-scroll whitespace-nowrap px-4 w-max hover:pause">
                {[...reviews, ...reviews].map((review, i) => (
                    <div key={i} className="w-[300px] md:w-[400px] p-8 bg-neutral-900 rounded-2xl border border-white/10 shrink-0 whitespace-normal">
                        <div className="flex gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />)}
                        </div>
                        <p className="text-gray-300 mb-6 italic">&quot;{review.text}&quot;</p>
                        <div>
                            <p className="font-bold text-white">{review.name}</p>
                            <p className="text-sm text-gray-500">{review.role}</p>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
}
