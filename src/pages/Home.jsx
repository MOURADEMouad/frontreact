import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import HeroSlider from '../components/HeroSlider';
import { Filter, Search, ShoppingCart, Check } from 'lucide-react';
import { getImageUrl } from '../utils/imageUtils';
import { useCart } from '../context/CartContext.jsx';
import { toast } from 'react-hot-toast';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    api.get('/products'),
                    api.get('/categories'),
                ]);
                setProducts(productsRes.data);
                setCategories(categoriesRes.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleCategoryFilter = async (categoryId) => {
        setSelectedCategory(categoryId);
        setLoading(true);
        try {
            const url = categoryId ? `/products?category=${categoryId}` : '/products';
            const { data } = await api.get(url);
            setProducts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = (e, product) => {
        e.preventDefault(); // Prevent navigation to details page
        addToCart(product, 1);
        toast.success(
            <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 mr-2" />
                <span>Added {product.name} to cart</span>
            </div>
        );
    };

    // ... (Loading and Error states remain same)

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading amazing products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-600 text-lg">Error: {error}</p>
            </div>
        );
    }

    return (
        <div className="animate-fadeInUp">
            {/* Hero Slider */}
            <HeroSlider />

            {/* Category Filter */}
            <div className="mb-8 glass rounded-2xl p-4 md:p-6 shadow-lg">
                {/* ... (Category Filter UI remains same) */}
                <div className="flex items-center mb-4">
                    <Filter className="w-5 h-5 text-indigo-600 mr-2" />
                    <h2 className="text-lg font-semibold text-gray-800">Filter by Category</h2>
                </div>
                <div className="flex flex-wrap gap-2 md:gap-3">
                    <button
                        onClick={() => handleCategoryFilter('')}
                        className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${selectedCategory === ''
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                            }`}
                    >
                        All Products
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category._id}
                            onClick={() => handleCategoryFilter(category._id)}
                            className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-sm md:text-base ${selectedCategory === category._id
                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                                }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            {products.length === 0 ? (
                <div className="text-center py-20">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-12 h-12 text-gray-400" />
                    </div>
                    <p className="text-xl text-gray-500 font-medium">No products found in this category</p>
                    <p className="text-gray-400 mt-2">Try selecting a different category</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
                    {products.map((product) => (
                        <Link
                            key={product._id}
                            to={`/product/${product._id}`}
                            className="card card-hover group flex flex-col h-full"
                        >
                            <div className="relative overflow-hidden flex-shrink-0">
                                <img
                                    src={getImageUrl(product.images && product.images.length > 0 ? product.images[0] : product.image)}
                                    alt={product.name}
                                    className="w-full h-48 md:h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className="badge bg-gradient-to-r from-green-400 to-blue-500 text-white shadow-lg text-xs md:text-sm">
                                        New
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 md:p-6 flex flex-col flex-1">
                                <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-1">
                                    {product.name}
                                </h2>
                                <p className="text-gray-600 text-xs md:text-sm mb-4 line-clamp-2 flex-1">{product.description}</p>
                                <div className="flex items-center justify-between mt-auto gap-2">
                                    <span className="text-2xl md:text-3xl font-bold gradient-text">
                                        ${product.price}
                                    </span>
                                    <button
                                        onClick={(e) => handleAddToCart(e, product)}
                                        className="btn-primary text-xs md:text-sm py-2 px-3 md:px-4 flex items-center space-x-1"
                                    >
                                        <ShoppingCart className="w-4 h-4" />
                                        <span>Add</span>
                                    </button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
