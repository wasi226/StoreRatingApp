import express from 'express';
import User from '../models/User.js';
import Store from '../models/Store.js';
import Rating from '../models/Rating.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Admin dashboard stats
router.get('/admin-stats', auth, authorize('admin'), async (req, res) => {
  try {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      User.countDocuments(),
      Store.countDocuments(),
      Rating.countDocuments()
    ]);

    // Get user distribution by role
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get recent activities
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt');

    const recentStores = await Store.find()
      .populate('ownerId', 'name')
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name averageRating createdAt');

    res.json({
      stats: {
        totalUsers,
        totalStores,
        totalRatings
      },
      usersByRole,
      recentUsers,
      recentStores
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Store owner dashboard stats
router.get('/store-stats', auth, authorize('store_owner'), async (req, res) => {
  try {
    const store = await Store.findOne({ ownerId: req.user._id });
    
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const totalRatings = await Rating.countDocuments({ storeId: store._id });
    
    // Get rating distribution
    const ratingDistribution = await Rating.aggregate([
      { $match: { storeId: store._id } },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Get recent ratings
    const recentRatings = await Rating.find({ storeId: store._id })
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      store,
      stats: {
        totalRatings,
        averageRating: store.averageRating
      },
      ratingDistribution,
      recentRatings
    });
  } catch (error) {
    console.error('Store dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;