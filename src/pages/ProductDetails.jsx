import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductGallery from '../components/ProductGallery';
import { useCart } from '../context/CartContext.jsx';
import { toast } from 'react-hot-toast';
import { ShoppingCart, ArrowLeft, Truck, Shield, Check, Package, Star } from 'lucide-react';
import { getImageUrl } from '../utils/imageUtils';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qty, setQty] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, qty);
        toast.success(
            <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 mr-2" />
                <span>Added to cart successfully!</span>
            </div>
        );
    };

    const handleBuyNow = () => {
        addToCart(product, qty);
        navigate('/cart');
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;
    if (!product) return <div className="text-center py-10">Product not found</div>;

    return (
        <div className="animate-fadeInUp max-w-7xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-indigo-600 mb-6 transition-colors font-medium"
            >
                <ArrowLeft className="w-5 h-5 mr-1" />
                Back to Products
            </button>

            <div className="card overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 md:p-8">
                    {/* Image Gallery Section */}
                    <ProductGallery
                        images={product.images && product.images.length > 0
                            ? product.images.map(img => getImageUrl(img))
                            : [getImageUrl(product.image)]}
                    />

                    {/* Details Section */}
                    <div className="flex flex-col justify-between space-y-6">
                        <div>
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-3">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{product.name}</h1>
                                <span className={`px-4 py-2 rounded-full text-sm font-bold w-fit ${product.stock > 0
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                    }`}>
                                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>

                            <div className="flex items-baseline gap-3 mb-6">
                                <div className="text-4xl font-bold gradient-text">${product.price}</div>
                                <div className="flex items-center text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-current" />
                                    ))}
                                    <span className="ml-2 text-gray-600 text-sm">(4.8)</span>
                                </div>
                            </div>

                            <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
                                {product.description}
                            </p>

                            {/* Features */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8">
                                <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-indigo-50 rounded-lg">
                                    <Truck className="w-5 h-5 md:w-6 md:h-6 text-indigo-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm md:text-base">Free Shipping</p>
                                        <p className="text-xs md:text-sm text-gray-600">On orders over $50</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-green-50 rounded-lg">
                                    <Shield className="w-5 h-5 md:w-6 md:h-6 text-green-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm md:text-base">Secure Payment</p>
                                        <p className="text-xs md:text-sm text-gray-600">100% protected</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-purple-50 rounded-lg">
                                    <Package className="w-5 h-5 md:w-6 md:h-6 text-purple-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm md:text-base">Easy Returns</p>
                                        <p className="text-xs md:text-sm text-gray-600">30-day guarantee</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-orange-50 rounded-lg">
                                    <Check className="w-5 h-5 md:w-6 md:h-6 text-orange-600 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm md:text-base">Quality Assured</p>
                                        <p className="text-xs md:text-sm text-gray-600">Premium products</p>
                                    </div>
                                </div>
                            </div>

                            {/* Quantity & Actions */}
                            {product.stock > 0 && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Quantity
                                        </label>
                                        <select
                                            value={qty}
                                            onChange={(e) => setQty(Number(e.target.value))}
                                            className="w-full md:w-auto px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                                        >
                                            {[...Array(Math.min(product.stock, 10)).keys()].map((x) => (
                                                <option key={x + 1} value={x + 1}>
                                                    {x + 1}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={handleAddToCart}
                                            className="flex-1 btn-primary flex items-center justify-center space-x-2 py-4 text-lg"
                                        >
                                            <ShoppingCart className="w-5 h-5" />
                                            <span>Add to Cart</span>
                                        </button>
                                        <button
                                            onClick={handleBuyNow}
                                            className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-4 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
