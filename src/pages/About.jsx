import { ShoppingBag, Users, Award, TrendingUp, Heart, Shield, Zap } from 'lucide-react';

const About = () => {
    const features = [
        {
            icon: <ShoppingBag className="w-8 h-8" />,
            title: "Wide Selection",
            description: "Thousands of products across multiple categories",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Secure Shopping",
            description: "Your data is protected with industry-standard encryption",
            gradient: "from-green-500 to-emerald-500"
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Fast Delivery",
            description: "Quick and reliable shipping to your doorstep",
            gradient: "from-yellow-500 to-orange-500"
        },
        {
            icon: <Heart className="w-8 h-8" />,
            title: "Customer First",
            description: "24/7 support to help you with any questions",
            gradient: "from-pink-500 to-rose-500"
        }
    ];

    const stats = [
        { number: "50K+", label: "Happy Customers", icon: <Users className="w-6 h-6" /> },
        { number: "10K+", label: "Products", icon: <ShoppingBag className="w-6 h-6" /> },
        { number: "99%", label: "Satisfaction Rate", icon: <Award className="w-6 h-6" /> },
        { number: "24/7", label: "Support", icon: <TrendingUp className="w-6 h-6" /> }
    ];

    return (
        <div className="max-w-7xl mx-auto animate-fadeInUp">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-5xl font-bold gradient-text mb-6">About ShopMERN</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    We're on a mission to revolutionize online shopping by providing the best products,
                    unbeatable prices, and exceptional customer service.
                </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                {stats.map((stat, index) => (
                    <div key={index} className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
                        <div className="flex justify-center mb-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                                {stat.icon}
                            </div>
                        </div>
                        <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                        <div className="text-gray-600 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Story Section */}
            <div className="card p-12 mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Story</h2>
                <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                    <p>
                        Founded in 2024, ShopMERN started with a simple idea: make online shopping easier,
                        faster, and more enjoyable for everyone. What began as a small project has grown into
                        a thriving e-commerce platform serving thousands of customers worldwide.
                    </p>
                    <p>
                        We believe that shopping should be an experience, not just a transaction. That's why
                        we've built a platform that combines cutting-edge technology with a human touch,
                        ensuring every customer feels valued and supported throughout their journey.
                    </p>
                    <p>
                        Our team is passionate about innovation, quality, and customer satisfaction. We're
                        constantly evolving, adding new features, and expanding our product catalog to meet
                        your needs.
                    </p>
                </div>
            </div>

            {/* Features Grid */}
            <div className="mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Choose Us</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="card p-6 hover:shadow-xl transition-all duration-300 group">
                            <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center text-white mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="card p-12 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
                <p className="text-lg mb-6 opacity-90">
                    Join thousands of happy customers and discover amazing products today!
                </p>
                <a href="/" className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                    Browse Products
                </a>
            </div>
        </div>
    );
};

export default About;
