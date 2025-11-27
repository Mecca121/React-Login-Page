import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '', form: '' });

  const validate = () => {
    const newErrors = { email: '', password: '', form: '' };
    if (!email.includes('@')) newErrors.email = 'Please enter a valid email.';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters.';
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Logged in successfully!');
      setErrors({ email: '', password: '', form: '' });
    } else {
      setErrors((prev) => ({ ...prev, form: 'Please fix the errors above.' }));
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h1 className="login-title">Login Here</h1>

        <div className="form-group">
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            className={`input ${errors.email ? 'input-error' : ''}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            type="password"
            className={`input ${errors.password ? 'input-error' : ''}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        {errors.form && <p className="error-text form-error">{errors.form}</p>}

        <button type="submit" className="button">Log in</button>
      </form>
    </div>
  );
}

export default Login;
