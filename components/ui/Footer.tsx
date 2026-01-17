export default function Footer() {
    return (
        <footer className="bg-black py-12 px-6 border-t border-white/10 text-gray-400">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
                <div>
                    <h2 className="text-white text-2xl font-bold mb-4">AGENCY.</h2>
                    <p>Jakarta, Indonesia</p>
                    <p>hello@agency.com</p>
                    <p>+62 812 3456 7890</p>
                </div>

                <div className="flex gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-white font-bold">Menu</span>
                        <a href="#" className="hover:text-white transition-colors">Home</a>
                        <a href="#services" className="hover:text-white transition-colors">Services</a>
                        <a href="#hire" className="hover:text-white transition-colors">Hire Us</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-white font-bold">Socials</span>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-sm text-center md:text-left">
                © 2024 Agency Inc. All rights reserved.
            </div>
        </footer>
    );
}
