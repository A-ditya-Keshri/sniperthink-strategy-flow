import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import strategySteps from '../data/strategySteps';

const API_URL = import.meta.env.VITE_API_URL || '';

function InterestForm({ isOpen, onClose, preselectedStep }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        step: preselectedStep || '',
    });
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const response = await axios.post(`${API_URL}/api/interest`, formData);
            setStatus('success');
            setMessage(response.data.message);
            // Reset form after success
            setTimeout(() => {
                setFormData({ name: '', email: '', step: '' });
            }, 2000);
        } catch (error) {
            setStatus('error');
            if (error.response?.data?.message) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Something went wrong. Please try again.');
            }
        }
    };

    const handleClose = () => {
        setStatus('idle');
        setMessage('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="form-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                >
                    <motion.div
                        className="form-modal"
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="form-close-btn" onClick={handleClose}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>

                        <div className="form-header">
                            <h2>I'm Interested</h2>
                            <p>Tell us which strategy step excites you most and we'll reach out with a personalised demo.</p>
                        </div>

                        {status === 'success' ? (
                            <motion.div
                                className="form-success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <div className="success-icon">✓</div>
                                <p>{message}</p>
                                <button className="form-submit-btn" onClick={handleClose}>
                                    Close
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="interest-name">Full Name</label>
                                    <input
                                        id="interest-name"
                                        type="text"
                                        name="name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        disabled={status === 'loading'}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="interest-email">Email Address</label>
                                    <input
                                        id="interest-email"
                                        type="email"
                                        name="email"
                                        placeholder="john@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        disabled={status === 'loading'}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="interest-step">Interested Strategy Step</label>
                                    <select
                                        id="interest-step"
                                        name="step"
                                        value={formData.step}
                                        onChange={handleChange}
                                        required
                                        disabled={status === 'loading'}
                                    >
                                        <option value="">Select a step...</option>
                                        {strategySteps.map((s) => (
                                            <option key={s.id} value={s.title}>
                                                {s.icon} {s.title} — {s.subtitle}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {status === 'error' && (
                                    <motion.div
                                        className="form-error"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        {message}
                                    </motion.div>
                                )}

                                <button
                                    type="submit"
                                    className="form-submit-btn"
                                    disabled={status === 'loading'}
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <span className="spinner" />
                                            Sending...
                                        </>
                                    ) : (
                                        'Submit Interest'
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default InterestForm;
