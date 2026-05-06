import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Property from '../models/Property.js';

const MONGO_URI = 'mongodb://127.0.0.1:27017/urbannest';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data (optional, but good for testing)
    // await User.deleteMany({});
    // await Property.deleteMany({});

    // 1. Create or Find Admin User
    let admin = await User.findOne({ email: 'admin@urbannest.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@urbannest.com',
        password: 'password123',
        role: 'admin',
        isVerified: true
      });
      console.log('Admin user created');
    }

    // 2. Mock Properties
    const properties = [
      {
        title: 'Ethereal Heights Estate',
        description: 'A stunning modern estate with panoramic views.',
        type: 'house',
        status: 'for_sale',
        price: 2450000,
        location: {
          address: '1248 Oakwood Avenue',
          city: 'Beverly Hills',
          state: 'CA',
          country: 'USA',
          coordinates: { lat: 34.0736, lng: -118.4004 }
        },
        features: { bedrooms: 5, bathrooms: 4, areaSquareFeet: 3200, amenities: ['Pool', 'Gym'] },
        media: { photos: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'] },
        owner: admin._id,
        approvalStatus: 'approved'
      },
      {
        title: 'The Lincoln Townhome',
        description: 'Classic luxury in the heart of the village.',
        type: 'house',
        status: 'for_rent',
        price: 8500,
        location: {
          address: '452 Heritage Row',
          city: 'Greenwich Village',
          state: 'NY',
          country: 'USA',
          coordinates: { lat: 40.7335, lng: -74.0027 }
        },
        features: { bedrooms: 3, bathrooms: 2.5, areaSquareFeet: 1850, amenities: ['Garden'] },
        media: { photos: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'] },
        owner: admin._id,
        approvalStatus: 'approved'
      },
      {
        title: 'Nordic Retreat Cabin',
        description: 'Minimalist glass cabin in the snowy pines.',
        type: 'house',
        status: 'for_sale',
        price: 1120000,
        location: {
          address: '88 Pine Ridge Trail',
          city: 'Aspen',
          state: 'CO',
          country: 'USA',
          coordinates: { lat: 39.1911, lng: -106.8175 }
        },
        features: { bedrooms: 2, bathrooms: 2, areaSquareFeet: 1200, amenities: ['Fireplace'] },
        media: { photos: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'] },
        owner: admin._id,
        approvalStatus: 'approved'
      }
    ];

    await Property.insertMany(properties);
    console.log('Mock properties seeded');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
