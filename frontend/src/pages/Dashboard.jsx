import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Trash, Edit } from 'lucide-react';

const Dashboard = () => {
    const [myPosts, setMyPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchMyPosts = async () => {
            try {
                const { data } = await api.get('/auth/me/posts');
                setMyPosts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchMyPosts();
    }, []);

    const deletePost = async (id) => {
        if (window.confirm('Bu yazıyı silmek istediğinize emin misiniz?')) {
            try {
                await api.delete(`/posts/${id}`);
                setMyPosts(myPosts.filter(p => p._id !== id));
            } catch (error) {
                alert('Silinirken hata oluştu');
            }
        }
    };

    if (loading) return <div className="loader"></div>;

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Panelim</h1>
                <Link to="/create-post" className="btn btn-primary">Yeni Yazı Ekle</Link>
            </div>

            <div className="card" style={{ padding: '1rem' }}>
                <h2 className="font-bold mb-4">Yazılarım ({myPosts.length})</h2>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '1rem' }}>Başlık</th>
                                <th style={{ padding: '1rem' }}>Tarih</th>
                                <th style={{ padding: '1rem' }}>Durumu</th>
                                <th style={{ padding: '1rem' }}>Beğeni</th>
                                <th style={{ padding: '1rem' }}>İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myPosts.map(post => (
                                <tr key={post._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <Link to={`/post/${post.slug}`} className="font-bold text-primary">{post.title}</Link>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{new Date(post.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>{post.status}</td>
                                    <td style={{ padding: '1rem' }}>{post.likes?.length || 0}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div className="flex gap-2">
                                            <Link to={`/edit-post/${post._id}`} className="btn btn-outline btn-sm">
                                                <Edit size={16} />
                                            </Link>
                                            <button onClick={() => deletePost(post._id)} className="btn btn-danger btn-sm">
                                                <Trash size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {myPosts.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center" style={{ padding: '2rem' }}>Henüz yazınız bulunmuyor.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
