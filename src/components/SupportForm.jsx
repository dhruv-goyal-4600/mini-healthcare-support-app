import React, { useState } from 'react';

const SupportForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        type: 'Medical Consultation',
        message: ''
    });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.fullName) newErrors.fullName = 'Full Name is required';
        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.message) newErrors.message = 'Please provide a description';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({ ...formData, id: Date.now(), timestamp: new Date().toISOString() });
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                type: 'Medical Consultation',
                message: ''
            });
            setErrors({});
            alert("Support request submitted successfully!");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="glass-panel fade-in">
            <h2>🏥 Healthcare Support Request</h2>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                Please fill out this form for immediate assistance. Our NGO team reviews these requests daily using AI-assisted prioritization.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                        placeholder="John Doe"
                    />
                    {errors.fullName && <small className="text-danger">{errors.fullName}</small>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                            placeholder="john@example.com"
                        />
                        {errors.email && <small className="text-danger">{errors.email}</small>}
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                            placeholder="+1 234 567 890"
                        />
                        {errors.phone && <small className="text-danger">{errors.phone}</small>}
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Type of Support</label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd', cursor: 'pointer' }}
                    >
                        <option>Medical Consultation</option>
                        <option>Medicine Assistance</option>
                        <option>Mental Health Support</option>
                        <option>Emergency Help</option>
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message / Description</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd', resize: 'vertical' }}
                        placeholder="Describe your situation..."
                    />
                    {errors.message && <small className="text-danger">{errors.message}</small>}
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                    Submit Request
                </button>
            </form>
        </div>
    );
};

export default SupportForm;
