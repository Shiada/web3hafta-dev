import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { BookOpen, Moon, Sun, User, LogOut, Edit } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-brand">
                    <BookOpen />
                    BEUBlog
                </Link>
                <div className="nav-links">
                    <button onClick={toggleTheme} className="nav-link" aria-label="Toggle Theme">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>

                    {user ? (
                        <>
                            <Link to="/create-post" className="nav-link">
                                <Edit size={20} /> Yaz
                            </Link>
                            <Link to="/dashboard" className="nav-link">
                                <User size={20} /> {user.username}
                            </Link>
                            <button onClick={handleLogout} className="btn btn-danger btn-sm">
                                <LogOut size={16} style={{ marginRight: '4px' }} /> Çıkış
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Giriş Yap</Link>
                            <Link to="/register" className="btn btn-primary">Kayıt Ol</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
