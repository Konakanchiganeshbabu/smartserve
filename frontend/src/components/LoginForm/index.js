import API_BASE_URL from '../../config';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from "js-cookie";
import { ThreeDots } from "react-loader-spinner";
import './index.css';

const LoginForm = () => {
    const [number, setNumber] = useState("");
    const [password, setPassword] = useState("");
    const [loginRole, setLoginRole] = useState("user");
    const [errorMsg, setErrorMsg] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = Cookies.get("smartserve_token");
        if (token !== undefined) {
            navigate("/");
        }
    }, [navigate]);

    const onChangeNumber = (event) => setNumber(event.target.value);
    const onChangePassword = (event) => setPassword(event.target.value);

    const onSubmitForm = async (event) => {
        event.preventDefault();
        setErrorMsg("");
        setIsLoading(true);

        const url = loginRole === "user"
                ? `${API_BASE_URL}/users/login`
                : `${API_BASE_URL}/providers/login`;

        const userDetails = {
            contactNumber: number,
            password
        };

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userDetails)
            });

            const data = await response.json();

            if (response.ok) {
                Cookies.set("smartserve_token", data.smartserve_token, {
                    expires: 7,
                    path: "/"
                });

                navigate("/");
            } else {
                setErrorMsg(data.message);
            }
        } catch (error) {
            console.error(error);
            setErrorMsg("Something went wrong");
        }

        setIsLoading(false);
    };

    return (
        <div className='bg-container'>
            <div className='main-wrapper'>
                <div className='logo-section'>
                    <img
                        src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770054479/b797cd18-ff54-4842-9438-f9976aca9071_dry5iy.png"
                        alt="SmartServe Logo"
                        className='login-logo'
                    />
                </div>

                <div className='login-card'>
                    <div className='toggle-container'>
                        <button
                            type="button"
                            className={`toggle-btn ${loginRole === 'user' ? 'active-user' : ''}`}
                            onClick={() => setLoginRole('user')}
                        >
                            Login as User
                        </button>
                        <button
                            type="button"
                            className={`toggle-btn ${loginRole === 'provider' ? 'active-provider' : ''}`}
                            onClick={() => setLoginRole('provider')}
                        >
                            Login as Provider
                        </button>
                    </div>

                    <form className='form-container' onSubmit={onSubmitForm}>
                        <div className='input-group'>
                            <label htmlFor='number'>Mobile Number</label>
                            <input
                                type='text'
                                id='number'
                                value={number}
                                onChange={onChangeNumber}
                                required
                            />
                        </div>

                        <div className='input-group'>
                            <label htmlFor='password'>Password</label>
                            <input
                                type='password'
                                id='password'
                                value={password}
                                onChange={onChangePassword}
                                required
                            />
                            {errorMsg && <p className='error-msg'>{errorMsg}</p>}
                        </div>

                        <div className='forgot-pass-wrapper'>
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </div>

                        <button
                            type='submit'
                            className={`login-btn ${loginRole === 'provider' ? 'bg-orange' : 'bg-blue'}`}
                            disabled={isLoading}
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center"
                            }}
                        >
                            {isLoading ? (
                                <ThreeDots
                                    height="20"
                                    width="40"
                                    color="#ffffff"
                                    ariaLabel="loading"
                                />
                            ) : (
                                "Login"
                            )}
                        </button>

                        <p className='signup-link'>
                            Don't have an account? <Link to="/signup">Sign Up</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;