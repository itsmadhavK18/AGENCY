import Link from "next/link";
import MainScene from "@/components/3d/MainScene";
import HowWeWork from "@/components/ui/HowWeWork";
import Testimonials from "@/components/ui/Testimonials";
import Contact from "@/components/ui/Contact";
import About from "@/components/ui/About";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen text-foreground">
      {/* 3D Background */}
      <MainScene />

      {/* Scrollable Content */}
      <div className="relative z-10 w-full">

        {/* Hero Section */}
        <section className="h-screen flex flex-col items-start justify-center px-6 md:px-20 max-w-7xl mx-auto pointer-events-none">
          <div className="pointer-events-auto mt-20">
            <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              We craft <br />
              3D-first experiences <br />
              that convert.
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10">
              Elevate your brand with immersive web environments and high-performance engineering.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                Hire Us
              </button>
              <button className="px-8 py-4 border border-white/20 hover:border-white/50 bg-black/50 backdrop-blur-md rounded-lg transition-colors">
                View Services
              </button>
            </div>
          </div>
        </section>

        {/* Spacer for scroll effect */}
        <section className="h-[40vh]" />

        {/* Services Section */}
        <section id="services" className="min-h-screen bg-black/40 backdrop-blur-md border-t border-white/5 px-6 md:px-20 py-20 rounded-t-[50px]">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {['Video Editing', 'Content Writing', 'Development', 'Marketing'].map((service, i) => (
              <Link href={`/services/${service.toLowerCase().replace(' ', '-')}`} key={i}>
                <div className="group p-10 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer h-full">
                  <h3 className="text-2xl font-bold mb-4">{service}</h3>
                  <p className="text-gray-400 mb-6">Premium {service.toLowerCase()} solutions tailored for your growth.</p>
                  <span className="text-sm font-mono text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">Explore &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <HowWeWork />
        <Testimonials />
        <About />
        <Contact />
        <Footer />

      </div>
    </main>
  );
}
