import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Giriş başarısız');
        }
    };

    return (
        <div className="container">
            <div className="auth-container card" style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem' }}>
                <h2 className="text-2xl font-bold mb-4 text-center">Tekrar Hoş Geldiniz</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">E-posta</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Parola</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary btn-full mt-4">
                        <LogIn size={20} /> Giriş Yap
                    </button>
                </form>
                <p className="text-center mt-4 text-muted">
                    Hesabınız yok mu? <Link to="/register" className="font-bold">Kayıt Ol</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
