import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/contact', formData);
            toast.success('Message sent! We\'ll get back to you soon.');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            toast.error('Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-7xl mx-auto animate-fadeInUp">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold gradient-text mb-4">Get In Touch</h1>
                <p className="text-gray-600 text-lg">We'd love to hear from you. Send us a message!</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info Cards */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="card p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                            <Mail className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-800 mb-2">Email Us</h3>
                        <a href="mailto:mouadmourade89@gmail.com" className="text-gray-600 hover:text-indigo-600 transition-colors">
                            mouadmourade89@gmail.com
                        </a>
                    </div>

                    <div className="card p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                            <Phone className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-800 mb-2">Call Us</h3>
                        <a href="tel:0632042578" className="text-gray-600 hover:text-green-600 transition-colors">
                            0632 04 25 78
                        </a>
                        <p className="text-gray-500 text-sm mt-1">Mon-Sat 9am-7pm</p>
                    </div>

                    <div className="card p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-800 mb-2">Visit Us</h3>
                        <p className="text-gray-600">Derb Sultan</p>
                        <p className="text-gray-600">Casablanca, Morocco</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <div className="card p-8">
                        <div className="flex items-center mb-6">
                            <MessageSquare className="w-6 h-6 text-indigo-600 mr-2" />
                            <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="How can we help?"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    className="input-field resize-none"
                                    placeholder="Tell us more about your inquiry..."
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2">
                                <Send className="w-5 h-5" />
                                <span>Send Message</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
