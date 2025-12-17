import { products, categories, users, orders } from '../data/mockData';

// Mock API to simulate backend calls
// Mock API to simulate backend calls
const api = {
    get: (url) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    console.log(`[Mock API] GET ${url}`);

                    // 1. Exact match for orders/myorders (Priority over /orders)
                    if (url === '/orders/myorders') {
                        // For simplicity, return all orders for the current user
                        // In a real app we'd decode the token, here we assume all orders belong to test user or filtered client side
                        // But let's look for headers or just return all for demo
                        resolve({ data: orders });
                        return;
                    }


                    // 2. Exact match for admin orders
                    if (url === '/orders') {
                        resolve({ data: orders });
                        return;
                    }

                    // 3. Exact match for categories
                    if (url === '/categories') {
                        resolve({ data: categories });
                        return;
                    }

                    // 4. Single Product by ID (Check this BEFORE /products list)
                    // Matches /products/123 but not /products?category=...
                    if (url.match(/\/products\/[\w-]+$/)) {
                        const id = url.split('/').pop();
                        const product = products.find(p => p._id === id);
                        if (product) {
                            resolve({ data: product });
                        } else {
                            reject({ message: 'Product not found' });
                        }
                        return;
                    }

                    // 5. Product List (with or without query params)
                    if (url.startsWith('/products')) {
                        const urlObj = new URL('http://mock' + url);
                        const categoryId = urlObj.searchParams.get('category');

                        if (categoryId) {
                            const filtered = products.filter(p => p.category === categoryId);
                            resolve({ data: filtered });
                        } else {
                            resolve({ data: products });
                        }
                        return;
                    }

                    // 6. Contact Messages
                    if (url === '/contact') {
                        resolve({ data: [] }); // Empty messages for now
                        return;
                    }

                    if (url.startsWith('/users')) {
                        resolve({ data: users });
                        return;
                    }

                    reject({ message: 'Not found' });
                } catch (err) {
                    reject({ message: err.message });
                }
            }, 500); // 500ms delay
        });
    },
    post: (url, data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log(`[Mock API] POST ${url}`, data);

                if (url === '/auth/login') {
                    const user = users.find(u => u.email === data.email);
                    if (user) {
                        resolve({ data: user });
                    } else {
                        // Default mock user for valid email format implies success in this demo
                        resolve({
                            data: {
                                _id: 'mock-user-id',
                                name: 'Test User',
                                email: data.email,
                                token: 'mock-token',
                                role: 'user'
                            }
                        });
                    }
                } else if (url === '/auth/register') {
                    resolve({
                        data: {
                            _id: 'new-user-id-' + Date.now(),
                            name: data.name,
                            email: data.email,
                            token: 'mock-token',
                            role: 'user'
                        }
                    });
                } else if (url === '/orders') {
                    const newOrder = {
                        _id: 'ORDER-' + Date.now(),
                        ...data,
                        user: { _id: 'mock-user-id', name: 'Test User', email: 'test@example.com' }, // Mock user attachment
                        isPaid: true, // Auto pay for demo
                        paidAt: new Date(),
                        isDelivered: false,
                        createdAt: new Date(),
                        totalPrice: data.totalPrice || 0
                    };
                    orders.push(newOrder); // Add to local mock store
                    resolve({ data: newOrder });
                } else {
                    resolve({ data: { success: true } });
                }
            }, 500);
        });
    },
    put: (url, data) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log(`[Mock API] PUT ${url}`, data);

                if (url.startsWith('/orders/') && url.includes('/pay')) {
                    const id = url.split('/')[2];
                    const order = orders.find(o => o._id === id);
                    if (order) {
                        order.isPaid = true;
                        order.paidAt = new Date();
                        resolve({ data: order });
                    } else {
                        reject({ message: 'Order not found' });
                    }
                } else if (url.startsWith('/orders/') && url.includes('/deliver')) {
                    const id = url.split('/')[2];
                    const order = orders.find(o => o._id === id);
                    if (order) {
                        order.isDelivered = true;
                        order.deliveredAt = new Date();
                        resolve({ data: order });
                    } else {
                        reject({ message: 'Order not found' });
                    }
                } else {
                    resolve({ data });
                }
            }, 500);
        });
    },
    delete: (url) => Promise.resolve({ data: { success: true } }),
    // Mock interceptors to avoid errors if code uses them
    interceptors: {
        request: { use: () => { } },
        response: { use: () => { } }
    }
};

export default api;
