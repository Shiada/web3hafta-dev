import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Heart, Calendar, User as UserIcon } from 'lucide-react';

const PostDetail = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const { data } = await api.get(`/posts/by-slug/${slug}`);
                setPost(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    const handleLike = async () => {
        if (!user) {
            alert('Yazıyı beğenmek için giriş yapmalısınız');
            return;
        }
        try {
            const { data } = await api.put(`/posts/${post._id}/like`);
            setPost({ ...post, likes: data.likes });
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="loader"></div>;
    if (!post) return <div className="container text-center mt-8">Yazı bulunamadı.</div>;

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            {post.coverImage && (
                <img
                    src={post.coverImage}
                    alt={post.title}
                    style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: 'var(--radius)', marginBottom: '2rem' }}
                />
            )}

            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 className="text-2xl font-bold mb-4" style={{ fontSize: '2.5rem', lineHeight: 1.2 }}>{post.title}</h1>
                <div className="flex items-center justify-center gap-4 text-muted">
                    <span className="flex items-center gap-2"><UserIcon size={18} /> {post.author.username}</span>
                    <span className="flex items-center gap-2"><Calendar size={18} /> {new Date(post.createdAt).toLocaleDateString()}</span>
                    {post.category && <span>• {post.category.name}</span>}
                </div>
            </div>

            <div
                className="quill-content mb-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
            ></div>

            <div className="flex items-center gap-4" style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <button
                    onClick={handleLike}
                    className={`btn ${user && post.likes.includes(user._id) ? 'btn-danger' : 'btn-outline'}`}
                >
                    <Heart size={20} fill={user && post.likes.includes(user._id) ? "currentColor" : "none"} />
                    {post.likes.length} Beğeni
                </button>
            </div>
        </div>
    );
};

export default PostDetail;
