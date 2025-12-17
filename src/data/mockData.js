export const products = [
    {
        _id: '1',
        name: 'Premium Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and long battery life. Perfect for music lovers and professionals.',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'],
        category: 'electronics',
        stock: 50,
        rating: 4.8,
        reviews: 124
    },
    {
        _id: '2',
        name: 'Minimalist Wrist Watch',
        description: 'Elegant minimalist design with genuine leather strap. Water resistant and scratch proof glass.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'],
        category: 'accessories',
        stock: 30,
        rating: 4.5,
        reviews: 89
    },
    {
        _id: '3',
        name: 'Smart Fitness Tracker',
        description: 'Track your health metrics, sleep patterns, and workouts with our advanced fitness tracker.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80'],
        category: 'electronics',
        stock: 100,
        rating: 4.2,
        reviews: 256
    },
    {
        _id: '4',
        name: 'Designer Sunglasses',
        description: 'UV protection with style. These classic aviator sunglasses are perfect for any sunny day.',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80'],
        category: 'accessories',
        stock: 45,
        rating: 4.7,
        reviews: 112
    },
    {
        _id: '5',
        name: 'Professional Camera Lens',
        description: 'Capture stunning photos with this high-aperture portrait lens. Compatible with major brands.',
        price: 599.99,
        image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=500&q=80'],
        category: 'electronics',
        stock: 15,
        rating: 4.9,
        reviews: 42
    },
    {
        _id: '6',
        name: 'Organic Cotton T-Shirt',
        description: 'Sustainable fashion at its best. Soft, durable, and eco-friendly cotton t-shirt available in multiple colors.',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80'],
        category: 'fashion',
        stock: 200,
        rating: 4.4,
        reviews: 320
    }
];

export const categories = [
    { _id: 'electronics', name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80' },
    { _id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80' },
    { _id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=500&q=80' },
    { _id: 'home', name: 'Home & Living', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&q=80' }
];

export const users = [
    {
        _id: 'user1',
        name: 'Test User',
        email: 'test@example.com',
        token: 'mock-jwt-token-12345',
        role: 'user'
    },
    {
        _id: 'admin1',
        name: 'Admin User',
        email: 'admin@example.com',
        token: 'mock-admin-token-67890',
        role: 'admin'
    }
];

export const orders = [];
