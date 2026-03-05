import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope } from "react-icons/fa";
import Cookies from "js-cookie";
import API_BASE_URL from '../../config'
import './index.css';

const SignUpForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        number: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [role, setRole] = useState("user");
    const [backendError, setBackendError] = useState("");
    const navigate = useNavigate();

    // ✅ Redirect if token exists
    useEffect(() => {
        const token = Cookies.get("smartserve_token");
        if (token !== undefined) {
            navigate("/");
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });

        if (errors[e.target.id]) {
            setErrors({ ...errors, [e.target.id]: "" });
        }

        setBackendError("");
    };

    const handleBlur = (e) => {
        const { id, value } = e.target;

        if (!value && id !== 'email') {
            setErrors(prev => ({
                ...prev,
                [id]: `*Required ${id === 'number' ? 'mobile number' : id}`
            }));
        }
    };

    const onSubmitSignup = async (event) => {
        event.preventDefault();
        setBackendError("");

        if (formData.password !== formData.confirmPassword) {
            setErrors(prev => ({
                ...prev,
                confirmPassword: "*Passwords do not match"
            }));
            return;
        }

        const url =
            role === "user"
                ? `${API_BASE_URL}/users/signup`
                : `${API_BASE_URL}/providers/signup`;

        const payload =
            role === "user"
                ? {
                    name: formData.name,
                    contactNumber: formData.number,
                    email: formData.email,
                    password: formData.password
                }
                : {
                    name: formData.name,
                    contactNumber: formData.number,
                    email: formData.email,
                    password: formData.password,
                    city: "Not Set",
                    area: "Not Set"
                };

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                alert("Registration successful 🎉");
                navigate("/login");
            } else {
                setBackendError(data.message);
            }
        } catch (error) {
            console.error(error);
            setBackendError("Something went wrong. Please try again.");
        }
    };

    return (
        <div className='bg-container'>
            <div className='main-wrapper'>
                <div className='logo-section'>
                    <picture>
                        <source
                            media="(min-width: 768px)"
                            srcSet="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770054479/b797cd18-ff54-4842-9438-f9976aca9071_dry5iy.png"
                        />
                        <img
                            src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1769921528/SmartServe_mobile_view_qbtwzf.png"
                            alt="SmartServe Logo"
                            className='signup-logo'
                        />
                    </picture>
                </div>

                <div className='signup-card'>
                    <div className='toggle-container'>
                        <button
                            type="button"
                            className={`toggle-btn ${role === 'user' ? 'active-user' : ''}`}
                            onClick={() => setRole('user')}
                        >
                            <FaUser className="role-icon" /> Sign Up as User
                        </button>
                        <button
                            type="button"
                            className={`toggle-btn ${role === 'provider' ? 'active-provider' : ''}`}
                            onClick={() => setRole('provider')}
                        >
                            <FaEnvelope className="role-icon" /> Sign Up as Provider
                        </button>
                    </div>

                    <form className='form-container' onSubmit={onSubmitSignup}>
                        <div className='input-group'>
                            <label htmlFor='name'>Name</label>
                            <input
                                type='text'
                                id='name'
                                placeholder='Enter full name'
                                value={formData.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {errors.name && <p className='error-msg'>{errors.name}</p>}
                        </div>

                        <div className='input-group'>
                            <label htmlFor='number'>Mobile Number</label>
                            <input
                                type='text'
                                id='number'
                                placeholder='Enter mobile number'
                                value={formData.number}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {errors.number && <p className='error-msg'>{errors.number}</p>}
                        </div>

                        <div className='input-group'>
                            <label htmlFor='email'>Email (Optional)</label>
                            <input
                                type='email'
                                id='email'
                                placeholder='Enter email address'
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className='input-group'>
                            <label htmlFor='password'>Password</label>
                            <input
                                type='password'
                                id='password'
                                placeholder='Create password'
                                value={formData.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {errors.password && <p className='error-msg'>{errors.password}</p>}
                        </div>

                        <div className='input-group'>
                            <label htmlFor='confirmPassword'>Confirm Password</label>
                            <input
                                type='password'
                                id='confirmPassword'
                                placeholder='Re-enter password'
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {errors.confirmPassword && <p className='error-msg'>{errors.confirmPassword}</p>}
                        </div>

                        <button
                            type='submit'
                            className={`signup-btn ${role === 'provider' ? 'bg-orange' : 'bg-blue'}`}
                        >
                            Sign Up
                        </button>

                        {backendError && <p className='error-msg'>{backendError}</p>}

                        <p className='login-link'>
                            Already have an account? <Link to="/login">Login</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignUpForm;
