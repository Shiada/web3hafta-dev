import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const makeAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/blogdb');

        const email = process.argv[2];

        if (!email) {
            console.error('Lütfen bir email adresi girin (Örn: node make-admin.js user@example.com)');
            process.exit(1);
        }

        const user = await User.findOne({ email });

        if (!user) {
            console.error(`Kullanıcı (${email}) bulunamadı.`);
            process.exit(1);
        }

        user.role = 'admin';
        await user.save();

        console.log(`Kullanıcı (${email}) başarıyla admin yapıldı!`);
        process.exit();
    } catch (error) {
        console.error(`Hata: ${error.message}`);
        process.exit(1);
    }
};

makeAdmin();
