// import React, { useState } from 'react';
// import { Star, X } from 'lucide-react';
// import { useAuth } from '../../contexts/AuthContext';

// interface Store {
//   _id: string;
//   name: string;
//   address: string;
// }

// interface RatingModalProps {
//   store: Store;
//   currentRating?: number | null;
//   onClose: () => void;
//   onSubmit: () => void;
// }

// const RatingModal: React.FC<RatingModalProps> = ({ store, currentRating, onClose, onSubmit }) => {
//   const { token } = useAuth();
//   const [rating, setRating] = useState(currentRating || 0);
//   const [hoverRating, setHoverRating] = useState(0);
//   const [comment, setComment] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (rating === 0) {
//       setError('Please select a rating');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch('http://localhost:5000/api/ratings', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           storeId: store._id,
//           rating,
//           comment: comment.trim(),
//         }),
//       });

//       if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.message);
//       }

//       onSubmit();
//     } catch (err: Error) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const renderStars = () => {
//     const stars = [];
//     for (let i = 1; i <= 5; i++) {
//       const filled = i <= (hoverRating || rating);
//       stars.push(
//         <button
//           key={i}
//           type="button"
//           onClick={() => setRating(i)}
//           onMouseEnter={() => setHoverRating(i)}
//           onMouseLeave={() => setHoverRating(0)}
//           className="focus:outline-none transition-transform hover:scale-110"
//         >
//           <Star
//             className={`h-8 w-8 ${
//               filled ? 'text-yellow-400 fill-current' : 'text-gray-300'
//             }`}
//           />
//         </button>
//       );
//     }
//     return stars;
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-lg max-w-md w-full p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-lg font-semibold text-gray-900">
//             {currentRating ? 'Update Your Rating' : 'Rate Store'}
//           </h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-500 transition-colors"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="mb-6">
//           <h3 className="font-medium text-gray-900 mb-1">{store.name}</h3>
//           <p className="text-sm text-gray-500">{store.address}</p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           {error && (
//             <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
//               <p className="text-sm text-red-600">{error}</p>
//             </div>
//           )}

//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Your Rating
//             </label>
//             <div className="flex items-center justify-center space-x-1 mb-2">
//               {renderStars()}
//             </div>
//             <p className="text-center text-sm text-gray-500">
//               {rating === 0 && 'Click a star to rate'}
//               {rating === 1 && 'Poor'}
//               {rating === 2 && 'Fair'}
//               {rating === 3 && 'Good'}
//               {rating === 4 && 'Very Good'}
//               {rating === 5 && 'Excellent'}
//             </p>
//           </div>

//           <div className="mb-6">
//             <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
//               Comment (Optional)
//             </label>
//             <textarea
//               id="comment"
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//               rows={3}
//               maxLength={500}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
//               placeholder="Share your experience..."
//             />
//             <p className="text-xs text-gray-500 mt-1">
//               {comment.length}/500 characters
//             </p>
//           </div>

//           <div className="flex space-x-3">
//             <button
//               type="button"
//               onClick={onClose}
//               className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading || rating === 0}
//               className="flex-1 px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               {loading ? 'Submitting...' : (currentRating ? 'Update Rating' : 'Submit Rating')}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RatingModal;

import React, { useState } from 'react';
import { Star, X, } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Store {
  _id: string;
  name: string;
  address: string;
}

interface RatingModalProps {
  store: Store;
  currentRating?: number | null;
  onClose: () => void;
  onSubmit: () => void;
}

const RatingModal: React.FC<RatingModalProps> = ({ store, currentRating, onClose, onSubmit }) => {
  const { token } = useAuth();
  const [rating, setRating] = useState(currentRating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/ratings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          storeId: store._id,
          rating,
          comment: comment.trim(),
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Failed to submit rating');
      }

      onSubmit();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((i) => {
      const filled = i <= (hoverRating || rating);
      return (
        <button
          key={i}
          type="button"
          onClick={() => setRating(i)}
          onMouseEnter={() => setHoverRating(i)}
          onMouseLeave={() => setHoverRating(0)}
          className="focus:outline-none transition-transform hover:scale-110"
        >
          <Star className={`h-8 w-8 ${filled ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
        </button>
      );
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            {currentRating ? 'Update Your Rating' : 'Rate Store'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-6">
          <h3 className="font-medium text-gray-900 mb-1">{store.name}</h3>
          <p className="text-sm text-gray-500">{store.address}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Your Rating</label>
            <div className="flex items-center justify-center space-x-1 mb-2">{renderStars()}</div>
            <p className="text-center text-sm text-gray-500">
              {rating === 0 && 'Click a star to rate'}
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          </div>

          <div className="mb-6">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
              Comment (Optional)
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Share your experience..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">{comment.length}/500 characters</p>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || rating === 0}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Submitting...' : currentRating ? 'Update Rating' : 'Submit Rating'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RatingModal;
