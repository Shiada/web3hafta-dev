import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from './models/Post.js';
import slugify from 'slugify';

dotenv.config();

const migrateSlugs = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/blogdb');

        const posts = await Post.find({});
        console.log(`Toplam ${posts.length} yazı bulundu. Slug migrasyonu başlıyor...`);

        let count = 0;
        for (const post of posts) {
            if (!post.slug) {
                post.slug = slugify(post.title, { lower: true, strict: true }) + '-' + Math.floor(Math.random() * 10000);
                await post.save();
                console.log(`Güncellendi: ${post.title} -> ${post.slug}`);
                count++;
            }
        }

        console.log(`Migrasyon tamamlandı! ${count} yazının slug bilgisi güncellendi.`);
        process.exit();
    } catch (error) {
        console.error(`Hata: ${error.message}`);
        process.exit(1);
    }
};

migrateSlugs();
