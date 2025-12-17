import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Package, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const UserDashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/orders/myorders');
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    // Calculate statistics
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const pendingOrders = orders.filter(order => !order.isDelivered).length;
    const deliveredOrders = orders.filter(order => order.isDelivered).length;

    // Chart data - Spending over time
    const spendingData = {
        labels: orders.map(order => new Date(order.createdAt).toLocaleDateString()),
        datasets: [
            {
                label: 'Order Amount ($)',
                data: orders.map(order => order.totalPrice),
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
            },
        ],
    };

    // Order status chart
    const statusData = {
        labels: ['Delivered', 'Pending'],
        datasets: [
            {
                data: [deliveredOrders, pendingOrders],
                backgroundColor: [
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                ],
                borderColor: [
                    'rgb(34, 197, 94)',
                    'rgb(251, 191, 36)',
                ],
                borderWidth: 1,
            },
        ],
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Dashboard</h1>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-medium transition-colors text-sm md:text-base ${activeTab === 'overview'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        Overview
                    </button>
                </div>
            </div>

            {activeTab === 'overview' && (
                <div className="animate-fadeIn">
                    {/* Statistics Widgets */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white p-4 md:p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-indigo-100 text-xs md:text-sm font-medium">Total Orders</p>
                                    <p className="text-2xl md:text-3xl font-bold mt-1 md:mt-2">{totalOrders}</p>
                                </div>
                                <ShoppingBag className="w-8 h-8 md:w-12 md:h-12 text-indigo-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 md:p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-100 text-xs md:text-sm font-medium">Total Spent</p>
                                    <p className="text-2xl md:text-3xl font-bold mt-1 md:mt-2">${totalSpent.toFixed(2)}</p>
                                </div>
                                <DollarSign className="w-8 h-8 md:w-12 md:h-12 text-green-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-4 md:p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-yellow-100 text-xs md:text-sm font-medium">Pending</p>
                                    <p className="text-2xl md:text-3xl font-bold mt-1 md:mt-2">{pendingOrders}</p>
                                </div>
                                <Package className="w-8 h-8 md:w-12 md:h-12 text-yellow-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 md:p-6 rounded-lg shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-100 text-xs md:text-sm font-medium">Delivered</p>
                                    <p className="text-2xl md:text-3xl font-bold mt-1 md:mt-2">{deliveredOrders}</p>
                                </div>
                                <TrendingUp className="w-8 h-8 md:w-12 md:h-12 text-purple-200" />
                            </div>
                        </div>
                    </div>

                    {/* Charts */}
                    {orders.length > 0 && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                            <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-lg shadow">
                                <h3 className="text-base md:text-lg font-bold mb-4 text-gray-800">Spending History</h3>
                                <Line
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: true,
                                        plugins: {
                                            legend: {
                                                display: true,
                                                position: 'top',
                                            },
                                        },
                                        scales: {
                                            x: {
                                                ticks: {
                                                    maxRotation: 45,
                                                    minRotation: 45,
                                                    font: {
                                                        size: window.innerWidth < 768 ? 10 : 12
                                                    }
                                                }
                                            }
                                        }
                                    }}
                                    data={spendingData}
                                />
                            </div>
                            <div className="bg-white p-4 md:p-6 rounded-lg shadow">
                                <h3 className="text-base md:text-lg font-bold mb-4 text-gray-800">Order Status</h3>
                                <Doughnut
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: true,
                                        plugins: {
                                            legend: {
                                                position: 'bottom',
                                            },
                                        },
                                    }}
                                    data={statusData}
                                />
                            </div>
                        </div>
                    )}

                    {/* Orders List */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-800">My Orders</h2>
                        </div>
                        {orders.length === 0 ? (
                            <div className="p-8 text-center text-gray-500">
                                <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                                <p className="text-lg">No orders yet</p>
                                <p className="text-sm mt-2">Start shopping to see your orders here!</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-200">
                                {orders.map((order) => (
                                    <div key={order._id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className="font-semibold text-gray-900">
                                                        Order #{order._id.slice(-8).toUpperCase()}
                                                    </h3>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.isDelivered
                                                        ? 'bg-green-100 text-green-800'
                                                        : order.isPaid
                                                            ? 'bg-blue-100 text-blue-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {order.isDelivered ? 'Delivered' : order.isPaid ? 'Processing' : 'Pending'}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600">
                                                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                                <div className="mt-3">
                                                    <p className="text-sm text-gray-700 font-medium">Items:</p>
                                                    <ul className="mt-1 space-y-1">
                                                        {order.orderItems.map((item, index) => (
                                                            <li key={index} className="text-sm text-gray-600">
                                                                • {item.name} x {item.qty}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="mt-4 md:mt-0 md:text-right">
                                                <p className="text-2xl font-bold text-indigo-600">
                                                    ${order.totalPrice.toFixed(2)}
                                                </p>
                                                {order.isDelivered && order.deliveredAt && (
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        Delivered on {new Date(order.deliveredAt).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
