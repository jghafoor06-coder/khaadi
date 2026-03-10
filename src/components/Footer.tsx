import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-neutral-100 py-16 px-8 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-2xl font-serif mb-6">Khaadi Premium</h2>
                    <p className="text-neutral-500 max-w-sm">
                        Elevating modern wardrobing through minimal design, exceptional materials, and enduring craftsmanship.
                    </p>
                </div>

                <div>
                    <h3 className="font-sans font-medium mb-4 text-sm tracking-wider uppercase">Shop</h3>
                    <ul className="space-y-3 text-neutral-500">
                        <li><a href="/Products" className="hover:text-black transition-colors">New Arrivals</a></li>
                        <li><a href="/Products" className="hover:text-black transition-colors">Women</a></li>
                        <li><a href="/Products" className="hover:text-black transition-colors">Men</a></li>
                        <li><a href="/Products" className="hover:text-black transition-colors">Collections</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-sans font-medium mb-4 text-sm tracking-wider uppercase">Assistance</h3>
                    <ul className="space-y-3 text-neutral-500">
                        <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                        <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                        <li><a href="#" className="hover:text-black transition-colors">Size Guide</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-400">
                <p>&copy; {new Date().getFullYear()} Khaadi Premium. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-black transition-colors">Instagram</a>
                    <a href="#" className="hover:text-black transition-colors">Twitter</a>
                    <a href="#" className="hover:text-black transition-colors">Pinterest</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
