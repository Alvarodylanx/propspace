const Property = require('../models/Property');

// @desc    Get all properties (Public Feed)
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res, next) => {
  try {
    const { city, minPrice, maxPrice } = req.query;
    
    let query = {};
    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(query).populate('user', 'username email avatar').sort({ createdAt: -1 });
    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user properties (Private Feed)
// @route   GET /api/properties/my
// @access  Private
const getMyProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate('user', 'username email avatar phone');
    if (property) {
      res.status(200).json(property);
    } else {
      res.status(404);
      throw new Error('Property not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create property
// @route   POST /api/properties
// @access  Private
const createProperty = async (req, res, next) => {
  try {
    const { title, description, price, city, country, propertyType, imageUrls } = req.body;

    if (!title || !description || !price || !city || !country || !propertyType || !imageUrls || imageUrls.length === 0) {
      res.status(400);
      throw new Error('Please fill all required fields');
    }

    const property = await Property.create({
      user: req.user._id,
      title,
      description,
      price,
      city,
      country,
      propertyType,
      imageUrls,
    });

    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private
const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      res.status(404);
      throw new Error('Property not found');
    }

    // Check for user ownership
    if (property.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to update this property');
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedProperty);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private
const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      res.status(404);
      throw new Error('Property not found');
    }

    // Check for user ownership
    if (property.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to delete this property');
    }

    await property.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
