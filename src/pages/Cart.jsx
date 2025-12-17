import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { Trash2, ShoppingBag, ArrowRight, CreditCard } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    const checkoutHandler = async () => {
        if (!user) {
            toast.error('Please login to checkout');
            navigate('/login');
            return;
        }

        try {
            const order = {
                orderItems: cartItems.map((item) => ({
                    product: item._id,
                    name: item.name,
                    image: item.image,
                    price: item.price,
                    qty: item.qty,
                })),
                shippingAddress: {
                    address: '123 Main St', // Placeholder
                    city: 'New York',
                    postalCode: '10001',
                    country: 'USA',
                },
                paymentMethod: 'PayPal',
                itemsPrice: totalPrice,
                taxPrice: 0,
                shippingPrice: 0,
                totalPrice: totalPrice,
            };

            await api.post('/orders', order);
            clearCart();
            toast.success('Order placed successfully! Thank you for your purchase.');
            navigate('/dashboard');
        } catch (error) {
            console.error('Order failed:', error);
            toast.error('Failed to place order. Please try again.');
        }
    };

    return (
        <div className="animate-fadeInUp">
            <h1 className="text-3xl font-bold mb-8 gradient-text flex items-center">
                <ShoppingBag className="w-8 h-8 mr-3" />
                Shopping Cart
            </h1>

            {cartItems.length === 0 ? (
                <div className="card p-12 text-center">
                    <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-12 h-12 text-indigo-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                    <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <Link
                        to="/"
                        className="btn-primary inline-flex items-center"
                    >
                        Start Shopping
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item._id} className="card p-4 flex items-center hover:shadow-md transition-shadow">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                                <div className="ml-6 flex-1">
                                    <Link
                                        to={`/product/${item._id}`}
                                        className="text-lg font-bold text-gray-800 hover:text-indigo-600 transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                    <p className="text-gray-500 text-sm mt-1">Unit Price: ${item.price}</p>
                                </div>
                                <div className="flex items-center space-x-6">
                                    <div className="text-center">
                                        <span className="block text-xs text-gray-500 uppercase font-bold">Qty</span>
                                        <span className="font-semibold text-gray-800">{item.qty}</span>
                                    </div>
                                    <div className="text-center w-24">
                                        <span className="block text-xs text-gray-500 uppercase font-bold">Total</span>
                                        <span className="font-bold text-indigo-600">${(item.qty * item.price).toFixed(2)}</span>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                        title="Remove item"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="card p-6 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                                    <span>${totalPrice}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-800">Total</span>
                                    <span className="text-2xl font-bold gradient-text">${totalPrice}</span>
                                </div>
                            </div>

                            <button
                                onClick={checkoutHandler}
                                className="w-full btn-primary flex items-center justify-center space-x-2"
                            >
                                <CreditCard className="w-5 h-5" />
                                <span>Proceed to Checkout</span>
                            </button>

                            <p className="text-xs text-gray-500 text-center mt-4">
                                Secure Checkout - 100% Money Back Guarantee
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
