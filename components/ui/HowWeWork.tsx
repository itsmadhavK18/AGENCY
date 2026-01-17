export default function HowWeWork() {
    return (
        <section className="py-20 px-6 md:px-20 bg-black/40 backdrop-blur-sm text-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold mb-16 text-center">Process</h2>
                <div className="grid md:grid-cols-4 gap-8">
                    {['Discovery', 'Strategy', 'Production', 'Launch'].map((step, i) => (
                        <div key={i} className="relative p-6 border-l border-white/20 hover:border-cyan-400 transition-colors">
                            <span className="text-4xl font-bold text-white/10 absolute -top-4 left-4">{`0${i + 1}`}</span>
                            <h3 className="text-xl font-bold mb-2 mt-4 relative z-10">{step}</h3>
                            <p className="text-sm text-gray-400">We dive deep into your brand before writing a single line of code.</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
