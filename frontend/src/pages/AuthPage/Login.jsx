import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
    const [step, setStep] = useState(1); // 1: input, 2: OTP
    const [authMethod, setAuthMethod] = useState('mobile'); // 'mobile' | 'email'
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');

    // OTP states
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const otpRefs = useRef([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [devOtp, setDevOtp] = useState('');

    // Timer
    const [timer, setTimer] = useState(60);

    const navigate = useNavigate();

    useEffect(() => {
        let interval;
        if (step === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    const handleSendOTP = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            let response;
            if (authMethod === 'mobile') {
                if (phoneNumber.length < 10) {
                    throw new Error('Please enter a valid 10-digit mobile number');
                }
                const formattedPhone = '+91' + phoneNumber; // assuming India
                response = await axios.post('http://127.0.0.1:8000/api/auth/send-otp/', {
                    phone_number: formattedPhone
                });
            } else {
                if (!email.includes('@')) {
                    throw new Error('Please enter a valid email address');
                }
                response = await axios.post('http://127.0.0.1:8000/api/auth/send-otp-email/', {
                    email: email
                });
            }

            setMessage(response.data.message);
            if (response.data.otp) {
                setDevOtp(response.data.otp);
                console.log('Development OTP:', response.data.otp);
            }
            setStep(2);
            setTimer(60);
            setOtp(['', '', '', '', '', '']);
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Failed to send verification code');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        if (e) e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) {
            setError('Please enter completely the 6-digit code');
            return;
        }

        setLoading(true);
        setError('');

        try {
            let response;
            if (authMethod === 'mobile') {
                const formattedPhone = '+91' + phoneNumber;
                response = await axios.post('http://127.0.0.1:8000/api/auth/verify-otp/', {
                    phone_number: formattedPhone,
                    code: code
                }, { withCredentials: true });
                localStorage.setItem('user_phone', formattedPhone);
            } else {
                response = await axios.post('http://127.0.0.1:8000/api/auth/verify-otp-email/', {
                    email: email,
                    code: code
                }, { withCredentials: true });
                localStorage.setItem('user_email', email);
            }

            setMessage('Authentication successful! Taking you in...');
            localStorage.setItem('user_id', response.data.user_id);

            setTimeout(() => {
                navigate('/');
                window.location.reload();
            }, 1000);
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid verification code');
            setOtp(['', '', '', '', '', '']);
            if (otpRefs.current[0]) otpRefs.current[0].focus();
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value !== '' && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h1>बिम्ब</h1>
                    <p>Welcome back to Bimbk Magazine</p>
                </div>

                {step === 1 ? (
                    <div className="login-card">
                        <div className="auth-tabs">
                            <button
                                className={`auth-tab ${authMethod === 'mobile' ? 'active' : ''}`}
                                onClick={() => { setAuthMethod('mobile'); setError(''); }}
                            >
                                Mobile
                            </button>
                            <button
                                className={`auth-tab ${authMethod === 'email' ? 'active' : ''}`}
                                onClick={() => { setAuthMethod('email'); setError(''); }}
                            >
                                Email
                            </button>
                        </div>

                        <form onSubmit={handleSendOTP} className="login-form">
                            {error && <div className="error-toast">{error}</div>}

                            <div className="form-group">
                                {authMethod === 'mobile' ? (
                                    <>
                                        <label>Mobile Number</label>
                                        <div className="phone-input-wrapper">
                                            <span className="country-code">+91</span>
                                            <input
                                                type="tel"
                                                value={phoneNumber}
                                                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                                                placeholder="Enter 10-digit number"
                                                maxLength="10"
                                                disabled={loading}
                                                autoFocus
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <label>Email Address</label>
                                        <div className="email-input-wrapper">
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="name@example.com"
                                                disabled={loading}
                                                autoFocus
                                            />
                                        </div>
                                    </>
                                )}
                            </div>

                            <button type="submit" className="login-submit-btn" disabled={loading || (authMethod === 'mobile' ? phoneNumber.length < 10 : !email.includes('@'))}>
                                {loading ? 'Sending...' : 'Get OTP Code'}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="login-card">
                        <div className="auth-verify-header">
                            <h2>Enter Verification Code</h2>
                            <p>
                                We sent a 6-digit code to <br />
                                <strong>{authMethod === 'mobile' ? `+91 ${phoneNumber}` : email}</strong>
                            </p>
                        </div>

                        {error && <div className="error-toast">{error}</div>}
                        {message && <div className="success-toast">{message}</div>}

                        {devOtp && (
                            <div className="dev-notice">
                                DEV MODE: Code is <code>{devOtp}</code>
                            </div>
                        )}

                        <form onSubmit={handleVerifyOTP} className="otp-form">
                            <div className="otp-inputs">
                                {otp.map((digit, idx) => (
                                    <input
                                        key={idx}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        ref={(el) => (otpRefs.current[idx] = el)}
                                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                        disabled={loading}
                                        className="otp-digit-box"
                                    />
                                ))}
                            </div>

                            <button type="submit" className="login-submit-btn" disabled={loading || otp.join('').length < 6}>
                                {loading ? 'Verifying...' : 'Verify & Sign In'}
                            </button>
                        </form>

                        <div className="otp-footer">
                            <div className="resend-wrapper">
                                {timer > 0 ? (
                                    <p>Resend code in <span>00:{timer < 10 ? `0${timer}` : timer}</span></p>
                                ) : (
                                    <button className="resend-btn" onClick={handleSendOTP} disabled={loading}>
                                        Resend Code
                                    </button>
                                )}
                            </div>
                            <button
                                className="change-method-btn"
                                onClick={() => { setStep(1); setDevOtp(''); setOtp(['', '', '', '', '', '']); setError(''); }}
                            >
                                Change {authMethod === 'mobile' ? 'number' : 'email'}
                            </button>
                        </div>
                    </div>
                )}

                <p className="login-disclaimer">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
    );
}

export default Login;
