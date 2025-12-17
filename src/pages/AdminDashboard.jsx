import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import { toast } from 'react-hot-toast';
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
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { getImageUrl } from '../utils/imageUtils';
import {
    LayoutDashboard,
    Package,
    FolderTree,
    ShoppingCart,
    Users,
    Mail,
    Trash2,
    CheckCircle,
    Menu,
    X
} from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

    // Pagination States
    const [currentPage, setCurrentPage] = useState({
        products: 1,
        orders: 1,
        users: 1,
        messages: 1
    });
    const itemsPerPage = 10;

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(null);
    const [editingItem, setEditingItem] = useState(null);

    // Form State
    const [formData, setFormData] = useState({});
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [productsRes, categoriesRes, ordersRes, usersRes, messagesRes] = await Promise.all([
                api.get('/products'),
                api.get('/categories'),
                api.get('/orders'),
                api.get('/users'),
                api.get('/contact'),
            ]);
            setProducts(productsRes.data);
            setCategories(categoriesRes.data);
            setOrders(ordersRes.data);
            setUsers(usersRes.data);
            setMessages(messagesRes.data);
        } catch (error) {
            console.error('Error fetching admin data:', error);
            toast.error('Failed to fetch data');
        }
    };

    const salesData = {
        labels: orders.map(order => new Date(order.createdAt).toLocaleDateString()),
        datasets: [
            {
                label: 'Sales',
                data: orders.map(order => order.totalPrice),
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const openModal = (type, item = null) => {
        setModalType(type);
        setEditingItem(item);
        setFormData(item || {});
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setFormData({});
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const uploadFileHandler = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        const formData = new FormData();
        files.forEach(file => {
            formData.append('images', file);
        });
        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };

            const { data } = await api.post('/upload/multiple', formData, config);
            // Append new images to existing ones
            setFormData((prev) => ({
                ...prev,
                images: [...(prev.images || []), ...data]
            }));
            setUploading(false);
            toast.success(`${files.length} image(s) uploaded successfully`);
        } catch (error) {
            console.error(error);
            setUploading(false);
            toast.error('Image upload failed');
        }
    };

    const removeImage = (index) => {
        setFormData((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (modalType === 'product') {
                if (editingItem) {
                    await api.put(`/products/${editingItem._id}`, formData);
                    toast.success('Product updated successfully');
                } else {
                    await api.post('/products', formData);
                    toast.success('Product created successfully');
                }
            } else if (modalType === 'category') {
                if (editingItem) {
                    await api.put(`/categories/${editingItem._id}`, formData);
                    toast.success('Category updated successfully');
                } else {
                    await api.post('/categories', formData);
                    toast.success('Category created successfully');
                }
            }
            fetchData();
            closeModal();
        } catch (error) {
            console.error('Error saving data:', error);
            toast.error('Failed to save data');
        }
    };

    const deleteHandler = async (type, id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const endpoint = type === 'messages' ? `/contact/${id}` : `/${type}/${id}`;
                await api.delete(endpoint);
                toast.success(`${type.slice(0, -1)} deleted successfully`);
                fetchData();
            } catch (error) {
                console.error(`Error deleting ${type}:`, error);
                toast.error(`Failed to delete ${type.slice(0, -1)}`);
            }
        }
    };

    const updateOrderStatus = async (id) => {
        try {
            await api.put(`/orders/${id}/deliver`);
            toast.success('Order marked as delivered');
            fetchData();
        } catch (error) {
            console.error('Error updating order:', error);
            toast.error('Failed to update order');
        }
    };

    const updateMessageStatus = async (id, status) => {
        try {
            await api.put(`/contact/${id}`, { status });
            toast.success('Message status updated');
            fetchData();
        } catch (error) {
            console.error('Error updating message:', error);
            toast.error('Failed to update message status');
        }
    };

    // Pagination helper
    const getPaginatedData = (data, type) => {
        const page = currentPage[type];
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return data.slice(startIndex, endIndex);
    };

    const handlePageChange = (type, page) => {
        setCurrentPage(prev => ({ ...prev, [type]: page }));
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'categories', label: 'Categories', icon: FolderTree },
        { id: 'orders', label: 'Orders', icon: ShoppingCart },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'messages', label: 'Messages', icon: Mail },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b z-30 p-4 flex items-center justify-between h-16">
                <h2 className="text-xl font-bold gradient-text">Admin Panel</h2>
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    aria-label="Open menu"
                >
                    <Menu className="w-6 h-6 text-gray-600" />
                </button>
            </div>

            {/* Floating Action Button for Mobile - Always Visible */}
            {!sidebarOpen && (
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="md:hidden fixed top-20 left-4 z-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-full shadow-2xl hover:shadow-xl transform hover:scale-110 transition-all duration-200"
                    aria-label="Open sidebar menu"
                >
                    <Menu className="w-6 h-6" />
                </button>
            )}

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-40 bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-screen
                w-64 md:w-auto
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                md:relative md:translate-x-0
                ${sidebarOpen ? 'md:w-64' : 'md:w-20'}
            `}>
                <div className="p-4 border-b flex items-center justify-between h-16">
                    <h2 className={`text-xl font-bold gradient-text ${!sidebarOpen && 'md:hidden'}`}>Admin Panel</h2>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors hidden md:block"
                    >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                    {/* Close button for mobile */}
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <nav className="flex-1 overflow-y-auto py-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    // Close sidebar on mobile when item selected
                                    if (window.innerWidth < 768) setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center px-4 md:px-4 py-3 mb-1 transition-colors ${!sidebarOpen && 'md:justify-center md:px-2'
                                    } ${isActive
                                        ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${sidebarOpen && 'mr-3'} ${!sidebarOpen && 'md:mr-0'}`} />
                                <span className={`font-medium ${!sidebarOpen && 'md:hidden'}`}>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto h-screen bg-gray-50 pt-16 md:pt-0">
                <div className="p-6 md:p-8 max-w-7xl mx-auto">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-6 animate-fadeInUp">
                            <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="card p-6 border-l-4 border-indigo-500">
                                    <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Sales</h3>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">${orders.reduce((acc, order) => acc + order.totalPrice, 0).toFixed(2)}</p>
                                </div>
                                <div className="card p-6 border-l-4 border-green-500">
                                    <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Orders</h3>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{orders.length}</p>
                                </div>
                                <div className="card p-6 border-l-4 border-yellow-500">
                                    <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Products</h3>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{products.length}</p>
                                </div>
                                <div className="card p-6 border-l-4 border-purple-500">
                                    <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Users</h3>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{users.length}</p>
                                </div>
                            </div>

                            <div className="card p-6">
                                <h3 className="text-lg font-bold mb-4 text-gray-800">Sales Overview</h3>
                                <Line options={{ responsive: true, maintainAspectRatio: true }} data={salesData} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <div className="space-y-6 animate-fadeInUp">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <h1 className="text-2xl font-bold text-gray-800">Products</h1>
                                <button onClick={() => openModal('product')} className="btn-primary py-2 px-4 text-sm">
                                    Add Product
                                </button>
                            </div>
                            <div className="card overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {getPaginatedData(products, 'products').map((product) => (
                                                <tr key={product._id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <img
                                                            src={getImageUrl(product.images && product.images.length > 0 ? product.images[0] : product.image)}
                                                            alt={product.name}
                                                            className="h-10 w-10 rounded-full object-cover"
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-500">${product.price}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-500">{product.stock}</td>
                                                    <td className="px-6 py-4 text-sm font-medium space-x-2">
                                                        <button onClick={() => openModal('product', product)} className="text-indigo-600 hover:text-indigo-900">
                                                            Edit
                                                        </button>
                                                        <button onClick={() => deleteHandler('products', product._id)} className="text-red-600 hover:text-red-900">
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination
                                    currentPage={currentPage.products}
                                    totalPages={Math.ceil(products.length / itemsPerPage)}
                                    onPageChange={(page) => handlePageChange('products', page)}
                                    totalItems={products.length}
                                    itemsPerPage={itemsPerPage}
                                />
                            </div>
                        </div>
                    )}

                    {
                        activeTab === 'categories' && (
                            <div className="space-y-6 animate-fadeInUp">
                                <div className="flex justify-between items-center">
                                    <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
                                    <button onClick={() => openModal('category')} className="btn-primary py-2 px-4 text-sm">
                                        Add Category
                                    </button>
                                </div>
                                <div className="card overflow-hidden">
                                    <ul className="divide-y divide-gray-100">
                                        {categories.map((category) => (
                                            <li key={category._id} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                                                <p className="text-sm font-bold text-gray-900">{category.name}</p>
                                                <div className="flex space-x-3">
                                                    <button onClick={() => openModal('category', category)} className="text-indigo-600 hover:text-indigo-900 font-medium">
                                                        Edit
                                                    </button>
                                                    <button onClick={() => deleteHandler('categories', category._id)} className="text-red-600 hover:text-red-900 font-medium">
                                                        Delete
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )
                    }

                    {
                        activeTab === 'orders' && (
                            <div className="space-y-6 animate-fadeInUp">
                                <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
                                <div className="card overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {getPaginatedData(orders, 'orders').map((order) => (
                                                    <tr key={order._id} className="hover:bg-gray-50">
                                                        <td className="px-6 py-4 text-sm text-gray-500">{order._id.substring(0, 10)}...</td>
                                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.user && order.user.name}</td>
                                                        <td className="px-6 py-4 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                                        <td className="px-6 py-4 text-sm text-gray-900 font-bold">${order.totalPrice.toFixed(2)}</td>
                                                        <td className="px-6 py-4">
                                                            {order.isDelivered ? (
                                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                                                    Delivered
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                                                    Pending
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-sm font-medium">
                                                            {!order.isDelivered && (
                                                                <button onClick={() => updateOrderStatus(order._id)} className="text-indigo-600 hover:text-indigo-900">
                                                                    Mark Delivered
                                                                </button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <Pagination
                                        currentPage={currentPage.orders}
                                        totalPages={Math.ceil(orders.length / itemsPerPage)}
                                        onPageChange={(page) => handlePageChange('orders', page)}
                                        totalItems={orders.length}
                                        itemsPerPage={itemsPerPage}
                                    />
                                </div>
                            </div>
                        )
                    }

                    {
                        activeTab === 'users' && (
                            <div className="space-y-6 animate-fadeInUp">
                                <h1 className="text-2xl font-bold text-gray-800">Users</h1>
                                <div className="card overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {getPaginatedData(users, 'users').map((user) => (
                                                    <tr key={user._id} className="hover:bg-gray-50">
                                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                                                        <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                                                        <td className="px-6 py-4">
                                                            {user.role === 'admin' ? (
                                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                                                                    Admin
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                                                    User
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-sm font-medium">
                                                            <button onClick={() => deleteHandler('users', user._id)} className="text-red-600 hover:text-red-900">
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <Pagination
                                        currentPage={currentPage.users}
                                        totalPages={Math.ceil(users.length / itemsPerPage)}
                                        onPageChange={(page) => handlePageChange('users', page)}
                                        totalItems={users.length}
                                        itemsPerPage={itemsPerPage}
                                    />
                                </div>
                            </div>
                        )
                    }

                    {
                        activeTab === 'messages' && (
                            <div className="space-y-6 animate-fadeInUp">
                                <h1 className="text-2xl font-bold text-gray-800">Contact Messages</h1>
                                <div className="card overflow-hidden">
                                    {messages.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500">
                                            <Mail className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                                            <p className="text-lg">No messages found</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="overflow-x-auto">
                                                <table className="min-w-full divide-y divide-gray-200">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">From</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-gray-200">
                                                        {getPaginatedData(messages, 'messages').map((msg) => (
                                                            <tr key={msg._id} className="hover:bg-gray-50">
                                                                <td className="px-6 py-4">
                                                                    <div className="text-sm font-medium text-gray-900">{msg.name}</div>
                                                                    <div className="text-sm text-gray-500">{msg.email}</div>
                                                                </td>
                                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{msg.subject}</td>
                                                                <td className="px-6 py-4">
                                                                    <div className="text-sm text-gray-700 max-w-xs truncate" title={msg.message}>
                                                                        {msg.message}
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${msg.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                                                        msg.status === 'read' ? 'bg-gray-100 text-gray-800' :
                                                                            'bg-green-100 text-green-800'
                                                                        }`}>
                                                                        {msg.status.toUpperCase()}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4 text-sm text-gray-900">
                                                                    {new Date(msg.createdAt).toLocaleDateString()}
                                                                </td>
                                                                <td className="px-6 py-4 text-sm font-medium space-x-2">
                                                                    {msg.status === 'new' && (
                                                                        <button
                                                                            onClick={() => updateMessageStatus(msg._id, 'read')}
                                                                            className="text-indigo-600 hover:text-indigo-900"
                                                                        >
                                                                            <CheckCircle className="w-5 h-5" />
                                                                        </button>
                                                                    )}
                                                                    <button
                                                                        onClick={() => deleteHandler('messages', msg._id)}
                                                                        className="text-red-600 hover:text-red-900"
                                                                    >
                                                                        <Trash2 className="w-5 h-5" />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <Pagination
                                                currentPage={currentPage.messages}
                                                totalPages={Math.ceil(messages.length / itemsPerPage)}
                                                onPageChange={(page) => handlePageChange('messages', page)}
                                                totalItems={messages.length}
                                                itemsPerPage={itemsPerPage}
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                        )
                    }

                    <Modal isOpen={isModalOpen} onClose={closeModal} title={modalType === 'product' ? (editingItem ? 'Edit Product' : 'Add Product') : (editingItem ? 'Edit Category' : 'Add Category')}>
                        <form onSubmit={handleSubmit}>
                            {modalType === 'product' && (
                                <>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name || ''}
                                                onChange={handleInputChange}
                                                className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Price</label>
                                            <input
                                                type="number"
                                                name="price"
                                                value={formData.price || ''}
                                                onChange={handleInputChange}
                                                className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Images</label>
                                            {uploading && <p className="text-sm text-blue-500">Uploading...</p>}
                                            <input
                                                type="file"
                                                multiple
                                                onChange={uploadFileHandler}
                                                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                                accept="image/*"
                                            />
                                        </div>
                                        {formData.images && formData.images.length > 0 && (
                                            <div className="grid grid-cols-2 gap-2 mt-2">
                                                {formData.images.map((img, index) => (
                                                    <div key={index} className="relative group">
                                                        <img
                                                            src={getImageUrl(img)}
                                                            alt={`Product ${index}`}
                                                            className="w-full h-24 object-cover rounded-lg border-2 border-gray-200"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(index)}
                                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        {(!formData.images || formData.images.length === 0) && (
                                            <p className="text-sm text-gray-500 mt-2">No images uploaded yet. Upload at least one image.</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Category</label>
                                        <select
                                            name="category"
                                            value={formData.category || ''}
                                            onChange={handleInputChange}
                                            className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map((cat) => (
                                                <option key={cat._id} value={cat._id}>
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Count In Stock</label>
                                        <input
                                            type="number"
                                            name="countInStock"
                                            value={formData.countInStock || ''}
                                            onChange={handleInputChange}
                                            className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description || ''}
                                            onChange={handleInputChange}
                                            className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>
                                </>
                            )}

                            {modalType === 'category' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name || ''}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full border rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        required
                                    />
                                </div>
                            )}

                            <div className="flex justify-end space-x-3 mt-6">
                                <button type="button" onClick={closeModal} className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">
                                    Cancel
                                </button>
                                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                                    Save
                                </button>
                            </div>
                        </form>
                    </Modal>

                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
