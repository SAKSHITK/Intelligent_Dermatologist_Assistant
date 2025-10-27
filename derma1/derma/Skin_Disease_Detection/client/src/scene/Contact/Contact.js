import React, { useState } from 'react';
import NavigationBar from '../Navigation_bar/Nav';
import Footer from '../Footer';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, you would send this data to a backend endpoint.
        // For now, we'll simulate a successful submission.
        console.log('Form submitted:', formData);
        setStatus('Thank you for your message! We will get back to you shortly.');
        setFormData({ name: '', email: '', message: '' }); // Clear the form
    };

    return (
        <>
            {/* <NavigationBar /> */}
            <div className="contact-container">
                <div className="contact-header">
                    <h1>Get In Touch</h1>
                    <p>Have a question or feedback? We'd love to hear from you. Please fill out the form below.</p>
                </div>
                <div className="contact-content">
                    <div className="contact-form-container">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <h3>Send us a Message</h3>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="6"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="submit-button">Send Message</button>
                            {status && <p className="status-message">{status}</p>}
                        </form>
                    </div>
                    <div className="contact-info-container">
                        <h3>Contact Information</h3>
                        <p>You can also reach us through any of the following methods:</p>
                        <div className="contact-info-item">
                            <h4>Email</h4>
                            <p>support@dermiscan.com</p>
                        </div>
                        <div className="contact-info-item">
                            <h4>Phone</h4>
                            <p>+91 123-456-7890</p>
                        </div>
                        <div className="contact-info-item">
                            <h4>Address</h4>
                            <p>123 Health St, Wellness City, Karnataka, India</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Contact;

