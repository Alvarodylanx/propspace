require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Property = require('./models/Property');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/propspace');
    
    // Try to find user 'alvaro' (case insensitive)
    const user = await User.findOne({ username: { $regex: 'alvaro', $options: 'i' } });
    
    if (user) {
      user.avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80';
      await user.save();
      console.log(`User profile updated for: ${user.username}`);
      
      // Add 4 properties
      const properties = [
        {
          user: user._id,
          title: 'Modern Apartment in Downtown',
          description: 'A beautiful and spacious modern apartment located in the heart of the city. Features floor-to-ceiling windows and premium appliances.',
          price: 2500,
          city: 'New York',
          country: 'USA',
          propertyType: 'Apartment',
          imageUrls: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80']
        },
        {
          user: user._id,
          title: 'Cozy Studio near the Park',
          description: 'Perfect studio for a single professional. Quiet neighborhood with easy access to transit and local cafes.',
          price: 1200,
          city: 'Seattle',
          country: 'USA',
          propertyType: 'Studio',
          imageUrls: ['https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80']
        },
        {
          user: user._id,
          title: 'Luxury Family House',
          description: '4 bedroom house with a large backyard, custom kitchen, and swimming pool. Perfect for growing families.',
          price: 850000,
          city: 'Austin',
          country: 'USA',
          propertyType: 'House',
          imageUrls: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80']
        },
        {
          user: user._id,
          title: 'Minimalist Penthouse',
          description: 'Newly renovated penthouse apartment with stunning, unobstructed views of the skyline.',
          price: 4800,
          city: 'Chicago',
          country: 'USA',
          propertyType: 'Apartment',
          imageUrls: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80']
        }
      ];

      await Property.insertMany(properties);
      console.log('4 Properties added successfully.');
    } else {
      console.log('Error: User containing "alvaro" not found.');
    }
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
};

seed();
