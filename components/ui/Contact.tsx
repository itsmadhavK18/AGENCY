"use client";
import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState<'idle' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <section id="hire" className="py-24 px-6 md:px-20 bg-neutral-950/60 backdrop-blur-sm">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">How to Hire Us</h2>
                <p className="text-gray-400 mb-12">Ready to start? Fill the shape below.</p>

                <div className="grid md:grid-cols-[1fr_2fr] gap-12">
                    <div className="space-y-8">
                        {[
                            { step: '01', title: 'Fill Brief', desc: 'Tell us your vision.' },
                            { step: '02', title: 'Get Proposal', desc: 'We align on scope & cost.' },
                            { step: '03', title: 'Kickoff', desc: 'We start building immediately.' }
                        ].map((s) => (
                            <div key={s.step} className="flex gap-4">
                                <span className="text-cyan-500 font-mono font-bold text-xl">{s.step}</span>
                                <div>
                                    <h4 className="font-bold text-white">{s.title}</h4>
                                    <p className="text-sm text-gray-500">{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input placeholder="Name" required className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors" />
                        <input placeholder="Email" type="email" required className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors" />
                        <select className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors bg-opacity-100">
                            <option className="bg-neutral-900">Project Type</option>
                            <option className="bg-neutral-900">Web Design</option>
                            <option className="bg-neutral-900">3D Experience</option>
                            <option className="bg-neutral-900">Development</option>
                        </select>
                        <textarea placeholder="Tell us about the project..." rows={4} className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors" />

                        <button className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-cyan-400 transition-colors relative overflow-hidden">
                            {status === 'success' ? 'Message Sent!' : 'Send Request'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
