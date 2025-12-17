import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: 'Welcome to ShopMERN',
            subtitle: 'Discover Amazing Products at Great Prices',
            description: 'Shop the latest trends in electronics, fashion, and more',
            gradient: 'from-indigo-600 to-purple-600',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200'
        },
        {
            title: 'New Arrivals',
            subtitle: 'Explore Our Latest Collection',
            description: 'Fresh products added daily - Don\'t miss out!',
            gradient: 'from-pink-600 to-rose-600',
            image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200'
        },
        {
            title: 'Special Offers',
            subtitle: 'Save Big on Your Favorites',
            description: 'Up to 50% off on selected items',
            gradient: 'from-green-600 to-teal-600',
            image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden mb-12 group">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                    </div>

                    {/* Content */}
                    <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl animate-fadeInUp">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
                                {slide.title}
                            </h1>
                            <p className="text-xl sm:text-2xl md:text-3xl text-white mb-4 drop-shadow-md">
                                {slide.subtitle}
                            </p>
                            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 drop-shadow-md">
                                {slide.description}
                            </p>
                            <button className="btn-primary text-base sm:text-lg px-8 py-3 shadow-2xl hover:scale-105 transition-transform">
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-2 sm:p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-2 sm:p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${index === currentSlide
                                ? 'bg-white w-8 sm:w-12'
                                : 'bg-white/50 hover:bg-white/75'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
