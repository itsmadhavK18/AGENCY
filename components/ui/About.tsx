export default function About() {
    return (
        <section id="about" className="py-20 px-6 md:px-20 bg-neutral-900/60 backdrop-blur-sm text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-8">About Us</h2>
                <p className="text-xl text-gray-400 mb-12 leading-relaxed">
                    We are a collective of digital artisans, engineers, and visionaries.
                    Standard web design bores us. We exist to push boundaries and build
                    digital experiences that feel like the future.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Quality Obsession", desc: "Pixel perfection is our baseline." },
                        { title: "Fast Turnaround", desc: "We ship at the speed of thought." },
                        { title: "Transparent Comms", desc: "No jargon, just results." }
                    ].map((item, i) => (
                        <div key={i} className="p-6 bg-white/5 rounded-xl border border-white/10">
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
