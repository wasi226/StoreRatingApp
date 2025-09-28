import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 100,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  address: {
    type: String,
    required: true,
    maxlength: 400,
    trim: true
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Update average rating when ratings change
storeSchema.methods.calculateAverageRating = async function() {
  const Rating = mongoose.model('Rating');
  const ratings = await Rating.find({ storeId: this._id });
  
  if (ratings.length === 0) {
    this.averageRating = 0;
    this.totalRatings = 0;
  } else {
    const sum = ratings.reduce((acc, rating) => acc + rating.rating, 0);
    this.averageRating = Math.round((sum / ratings.length) * 10) / 10; // Round to 1 decimal
    this.totalRatings = ratings.length;
  }
  
  await this.save();
};

export default mongoose.model('Store', storeSchema);