import express from 'express';
import { body, validationResult } from 'express-validator';
import Rating from '../models/Rating.js';
import Store from '../models/Store.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Submit or update rating (Normal users only)
router.post('/', auth, authorize('user'), [
  body('storeId')
    .notEmpty()
    .withMessage('Store ID is required'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Comment must not exceed 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { storeId, rating, comment } = req.body;

    // Validate store exists
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user already rated this store
    let existingRating = await Rating.findOne({
      userId: req.user._id,
      storeId
    });

    if (existingRating) {
      // Update existing rating
      existingRating.rating = rating;
      existingRating.comment = comment || '';
      await existingRating.save();

      res.json({
        message: 'Rating updated successfully',
        rating: existingRating
      });
    } else {
      // Create new rating
      const newRating = new Rating({
        userId: req.user._id,
        storeId,
        rating,
        comment: comment || ''
      });

      await newRating.save();

      res.status(201).json({
        message: 'Rating submitted successfully',
        rating: newRating
      });
    }
  } catch (error) {
    console.error('Submit rating error:', error);
    res.status(500).json({ message: 'Server error during rating submission' });
  }
});

// Get ratings for a store (Store owners can see their store's ratings)
router.get('/store/:storeId', auth, async (req, res) => {
  try {
    const { storeId } = req.params;
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Check permissions
    if (req.user.role === 'store_owner') {
      const store = await Store.findById(storeId);
      if (!store || store.ownerId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Access denied' });
      }
    } else if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const ratings = await Rating.find({ storeId })
      .populate('userId', 'name email')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Rating.countDocuments({ storeId });

    res.json({
      ratings,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's rating for a specific store
router.get('/user/:storeId', auth, authorize('user'), async (req, res) => {
  try {
    const rating = await Rating.findOne({
      userId: req.user._id,
      storeId: req.params.storeId
    });

    res.json({ rating });
  } catch (error) {
    console.error('Get user rating error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;