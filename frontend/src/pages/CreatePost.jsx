import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import api from '../api';
import { Save, Image as ImageIcon } from 'lucide-react';

const CreatePost = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await api.get('/categories');
                setCategories(data);
                if (data.length > 0) setSelectedCategory(data[0]._id);
            } catch (error) {
                console.error(error);
            }
        };
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        let coverImage = '';

        try {
            if (imageFile) {
                const formData = new FormData();
                formData.append('image', imageFile);
                const uploadRes = await api.post('/upload', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                coverImage = uploadRes.data;
            }

            await api.post('/posts', {
                title,
                content,
                category: selectedCategory,
                coverImage
            });

            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            alert('Yazı oluşturulurken hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    const quillModules = {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'image', 'code-block'],
            ['clean']
        ],
    };

    return (
        <div className="container">
            <div className="card" style={{ padding: '2rem' }}>
                <h1 className="text-2xl font-bold mb-8">Yeni Yazı Oluştur</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Başlık</label>
                        <input
                            type="text"
                            className="form-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Kategori</label>
                        <select
                            className="form-input"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="">Kategori Seçin</option>
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Kapak Görseli</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="file"
                                id="cover-upload"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files[0])}
                                style={{ display: 'none' }}
                            />
                            <label htmlFor="cover-upload" className="btn btn-outline" style={{ cursor: 'pointer' }}>
                                <ImageIcon size={20} /> Görsel Seç
                            </label>
                            {imageFile && <span className="text-sm text-muted">{imageFile.name}</span>}
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '4rem' }}>
                        <label className="form-label">İçerik</label>
                        <ReactQuill
                            theme="snow"
                            value={content}
                            onChange={setContent}
                            modules={quillModules}
                            style={{ height: '300px' }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        <Save size={20} /> {loading ? 'Kaydediliyor...' : 'Yayınla'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;
