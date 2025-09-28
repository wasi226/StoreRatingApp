import express from 'express';
import { body, validationResult } from 'express-validator';
import Store from '../models/Store.js';
import User from '../models/User.js';
import Rating from '../models/Rating.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all stores
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    let query = {};
    
    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const stores = await Store.find(query)
      .populate('ownerId', 'name email')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // If user is a normal user, get their ratings for these stores
    let storesWithUserRatings = stores;
    if (req.user.role === 'user') {
      const storeIds = stores.map(store => store._id);
      const userRatings = await Rating.find({
        userId: req.user._id,
        storeId: { $in: storeIds }
      });

      const ratingsMap = {};
      userRatings.forEach(rating => {
        ratingsMap[rating.storeId.toString()] = rating.rating;
      });

      storesWithUserRatings = stores.map(store => ({
        ...store.toJSON(),
        userRating: ratingsMap[store._id.toString()] || null
      }));
    }

    const total = await Store.countDocuments(query);

    res.json({
      stores: storesWithUserRatings,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new store (Admin only)
router.post('/', auth, authorize('admin'), [
  body('name')
    .isLength({ min: 1, max: 100 })
    .withMessage('Store name must not exceed 100 characters'),
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email'),
  body('address')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters'),
  body('ownerId')
    .notEmpty()
    .withMessage('Owner ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, address, ownerId } = req.body;

    // Check if store email already exists
    const existingStore = await Store.findOne({ email });
    if (existingStore) {
      return res.status(400).json({ message: 'Store already exists with this email' });
    }

    // Validate owner exists and update their role
    const owner = await User.findById(ownerId);
    if (!owner) {
      return res.status(400).json({ message: 'Owner not found' });
    }

    // Create new store
    const store = new Store({
      name,
      email,
      address,
      ownerId
    });

    await store.save();

    // Update user role to store_owner and link store
    owner.role = 'store_owner';
    owner.storeId = store._id;
    await owner.save();

    res.status(201).json({
      message: 'Store created successfully',
      store: store.toJSON()
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ message: 'Server error during store creation' });
  }
});

// Get store by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate('ownerId', 'name email');
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // If user is a normal user, get their rating for this store
    let storeData = store.toJSON();
    if (req.user.role === 'user') {
      const userRating = await Rating.findOne({
        userId: req.user._id,
        storeId: store._id
      });
      storeData.userRating = userRating ? userRating.rating : null;
    }

    res.json({ store: storeData });
  } catch (error) {
    console.error('Get store error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;