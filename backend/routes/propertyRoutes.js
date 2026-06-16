const express = require('express');
const router = express.Router();
const {
  getProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getProperties).post(protect, createProperty);
router.route('/my').get(protect, getMyProperties);
router.route('/:id').get(getPropertyById).put(protect, updateProperty).delete(protect, deleteProperty);

module.exports = router;
