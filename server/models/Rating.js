import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    maxlength: 500,
    trim: true
  }
}, {
  timestamps: true
});

// Ensure one rating per user per store
ratingSchema.index({ userId: 1, storeId: 1 }, { unique: true });

// Update store's average rating after saving/updating a rating
ratingSchema.post('save', async function() {
  const Store = mongoose.model('Store');
  const store = await Store.findById(this.storeId);
  if (store) {
    await store.calculateAverageRating();
  }
});

// Update store's average rating after deleting a rating
ratingSchema.post('findOneAndDelete', async function(doc) {
  if (doc) {
    const Store = mongoose.model('Store');
    const store = await Store.findById(doc.storeId);
    if (store) {
      await store.calculateAverageRating();
    }
  }
});

export default mongoose.model('Rating', ratingSchema);