import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

const seedUsers = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp-clone');
        console.log('Connected to MongoDB');

        const users = [
            { username: 'Cheran', name: 'Cheran', password: 'Cheran123' },
            { username: 'Pandiyan', name: 'Pandiyan', password: 'Pandiyan123' }
        ];

        for (const userData of users) {
            const existing = await User.findOne({ username: userData.username });
            if (!existing) {
                const hashedPassword = await bcrypt.hash(userData.password, 10);
                const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=random`;
                const user = new User({ ...userData, password: hashedPassword, avatarUrl });
                await user.save();
                console.log(`Created user: ${userData.username}`);
            } else {
                console.log(`User ${userData.username} already exists`);
            }
        }

        console.log('Seeding complete');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedUsers();