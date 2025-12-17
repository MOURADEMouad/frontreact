import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">ShopMERN</h3>
                        <p className="text-sm mb-4">
                            Your trusted online marketplace for quality products.
                            Shop with confidence and enjoy our exceptional customer service.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-indigo-400 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-indigo-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-indigo-400 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-indigo-400 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-sm hover:text-indigo-400 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-sm hover:text-indigo-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-sm hover:text-indigo-400 transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/cart" className="text-sm hover:text-indigo-400 transition-colors">
                                    Shopping Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Customer Service</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-sm hover:text-indigo-400 transition-colors">
                                    Shipping Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-indigo-400 transition-colors">
                                    Returns & Refunds
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-indigo-400 transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-indigo-400 transition-colors">
                                    Terms & Conditions
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                                <span className="text-sm">Derb Sultan, Casablanca, Morocco</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                                <a href="tel:0632042578" className="text-sm hover:text-indigo-400 transition-colors">
                                    0632 04 25 78
                                </a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                                <a href="mailto:mouadmourade89@gmail.com" className="text-sm hover:text-indigo-400 transition-colors">
                                    mouadmourade89@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-sm">
                        © {currentYear} ShopMERN. All rights reserved. Built with ❤️ using MERN Stack
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
