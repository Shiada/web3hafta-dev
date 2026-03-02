import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Calendar, User } from 'lucide-react';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const { data } = await api.get('/posts');
                setPosts(data);
            } catch (err) {
                setError('Yazılar yüklenirken hata oluştu');
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) return <div className="loader"></div>;
    if (error) return <div className="container"><div className="alert alert-danger mt-4">{error}</div></div>;

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Son Yazılar</h1>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3">
                {posts.map(post => (
                    <div key={post._id} className="card">
                        {post.coverImage && (
                            <img
                                src={post.coverImage}
                                alt={post.title}
                                className="w-full h-48 object-cover"
                                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                            />
                        )}
                        <div style={{ padding: '1.5rem' }}>
                            <div className="mb-2 text-sm text-muted">
                                {post.category ? post.category.name : 'Genel'}
                            </div>
                            <h2 className="font-bold mb-2" style={{ fontSize: '1.25rem' }}>
                                <Link to={`/post/${post.slug}`}>{post.title}</Link>
                            </h2>
                            <p className="text-muted mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {/* Çok basit bir HTML temizleyici */}
                                {post.content.replace(/<[^>]+>/g, '').substring(0, 150)}...
                            </p>
                            <div className="flex justify-between items-center text-sm text-muted">
                                <span className="flex items-center gap-2"><User size={16} /> {post.author.username}</span>
                                <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                ))}
                {posts.length === 0 && <p>Henüz yazı bulunmamaktadır.</p>}
            </div>
        </div>
    );
};

export default Home;
