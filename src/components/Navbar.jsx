import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { ShoppingCart, User, LogOut, Store, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <nav className="glass sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4 sm:px-6 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group" onClick={closeMobileMenu}>
                        <img src={logo} alt="ShopMERN" className="w-10 h-10 object-contain transform group-hover:scale-110 transition-transform duration-200" />
                        <span className="text-xl sm:text-2xl font-bold gradient-text">ShopMERN</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-6">
                        <Link
                            to="/about"
                            className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
                        >
                            About
                        </Link>
                        <Link
                            to="/contact"
                            className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
                        >
                            Contact
                        </Link>

                        <Link
                            to="/cart"
                            className="relative flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors duration-200 group"
                        >
                            <div className="relative">
                                <ShoppingCart className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-200" />
                                {cartItems.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                                        {cartItems.length}
                                    </span>
                                )}
                            </div>
                            <span className="font-medium">Cart</span>
                        </Link>

                        {user ? (
                            <>
                                {user.role === 'admin' ? (
                                    <Link
                                        to="/admin"
                                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                    >
                                        <User className="w-5 h-5" />
                                        <span className="font-semibold">Admin</span>
                                    </Link>
                                ) : (
                                    <Link
                                        to="/dashboard"
                                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                    >
                                        <User className="w-5 h-5" />
                                        <span className="font-semibold">Dashboard</span>
                                    </Link>
                                )}

                                <div className="flex items-center space-x-3 px-4 py-2 bg-gray-100 rounded-lg">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-medium text-gray-700">{user.name}</span>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="text-gray-500 hover:text-red-500 transition-colors duration-200"
                                        title="Logout"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-gray-700 hover:text-indigo-600 font-semibold transition-colors duration-200"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-primary"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button & Cart */}
                    <div className="flex lg:hidden items-center space-x-4">
                        <Link
                            to="/cart"
                            className="relative text-gray-700"
                            onClick={closeMobileMenu}
                        >
                            <ShoppingCart className="w-6 h-6" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={toggleMobileMenu}
                            className="text-gray-700 hover:text-indigo-600 transition-colors p-2"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4 animate-fadeInUp">
                        <div className="flex flex-col space-y-3">
                            <Link
                                to="/about"
                                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors py-2 px-4 rounded-lg hover:bg-gray-50"
                                onClick={closeMobileMenu}
                            >
                                About
                            </Link>
                            <Link
                                to="/contact"
                                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors py-2 px-4 rounded-lg hover:bg-gray-50"
                                onClick={closeMobileMenu}
                            >
                                Contact
                            </Link>

                            {user ? (
                                <>
                                    <div className="flex items-center space-x-3 px-4 py-3 bg-gray-100 rounded-lg">
                                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-medium text-gray-700 flex-1">{user.name}</span>
                                    </div>

                                    {user.role === 'admin' ? (
                                        <Link
                                            to="/admin"
                                            className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold"
                                            onClick={closeMobileMenu}
                                        >
                                            <User className="w-5 h-5" />
                                            <span>Admin Dashboard</span>
                                        </Link>
                                    ) : (
                                        <Link
                                            to="/dashboard"
                                            className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold"
                                            onClick={closeMobileMenu}
                                        >
                                            <User className="w-5 h-5" />
                                            <span>My Dashboard</span>
                                        </Link>
                                    )}

                                    <button
                                        onClick={() => {
                                            logout();
                                            closeMobileMenu();
                                        }}
                                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 transition-colors"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        <span>Logout</span>
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="text-center px-4 py-3 text-gray-700 hover:text-indigo-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                                        onClick={closeMobileMenu}
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="text-center btn-primary"
                                        onClick={closeMobileMenu}
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
