const mongoose = require('mongoose');

const propertySchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a property title'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    price: {
      type: Number,
      required: [true, 'Please add a price'],
    },
    city: {
      type: String,
      required: [true, 'Please add a city'],
    },
    country: {
      type: String,
      required: [true, 'Please add a country'],
    },
    propertyType: {
      type: String,
      required: [true, 'Please select a property type'],
      enum: ['Apartment', 'House', 'Studio'],
    },
    imageUrls: {
      type: [String],
      required: [true, 'Please add at least one image URL'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Property', propertySchema);
