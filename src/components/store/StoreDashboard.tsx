// import React, { useState, useEffect } from 'react';
// import { Star, Users, TrendingUp, Calendar } from 'lucide-react';
// import { useAuth } from '../../contexts/AuthContext';

// interface StoreStats {
//   store: {
//     _id: string;
//     name: string;
//     email: string;
//     address: string;
//     averageRating: number;
//     totalRatings: number;
//   };
//   stats: {
//     totalRatings: number;
//     averageRating: number;
//   };
//   ratingDistribution: Array<{ _id: number; count: number }>;
//   recentRatings: Array<{
//     _id: string;
//     rating: number;
//     comment: string;
//     createdAt: string;
//     userId: {
//       name: string;
//     };
//   }>;
// }

// const StoreDashboard: React.FC = () => {
//   const { token } = useAuth();
//   const [stats, setStats] = useState<StoreStats | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchStoreStats();
//   }, [fetchStoreStats]);

//   const fetchStoreStats = async () => {
//     try {
//       const response = await fetch('http://localhost:5000/api/dashboard/store-stats', {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       const data = await response.json();
//       setStats(data);
//     } catch (error) {
//       console.error('Failed to fetch store stats:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'sm') => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 >= 0.5;
//     const sizeClass = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star key={i} className={`${sizeClass} text-yellow-400 fill-current`} />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(
//           <div key={i} className="relative">
//             <Star className={`${sizeClass} text-gray-300`} />
//             <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
//               <Star className={`${sizeClass} text-yellow-400 fill-current`} />
//             </div>
//           </div>
//         );
//       } else {
//         stars.push(
//           <Star key={i} className={`${sizeClass} text-gray-300`} />
//         );
//       }
//     }

//     return stars;
//   };

//   const getRatingDistribution = () => {
//     const distribution = [1, 2, 3, 4, 5].map(rating => {
//       const found = stats?.ratingDistribution.find(item => item._id === rating);
//       return { rating, count: found?.count || 0 };
//     });
    
//     const maxCount = Math.max(...distribution.map(item => item.count));
    
//     return distribution.map(item => ({
//       ...item,
//       percentage: maxCount > 0 ? (item.count / maxCount) * 100 : 0
//     }));
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (!stats) {
//     return (
//       <div className="text-center py-12">
//         <p className="text-gray-500">Failed to load dashboard data</p>
//       </div>
//     );
//   }

//   return (
//     <div className="px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-900">{stats.store.name}</h1>
//         <p className="text-gray-600">Store Dashboard & Analytics</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
//         <div className="bg-white overflow-hidden shadow-lg rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <Star className="h-6 w-6 text-yellow-600" />
//               </div>
//               <div className="ml-5 w-0 flex-1">
//                 <dl>
//                   <dt className="text-sm font-medium text-gray-500 truncate">Average Rating</dt>
//                   <dd className="flex items-center space-x-2">
//                     <span className="text-2xl font-bold text-gray-900">
//                       {stats.stats.averageRating.toFixed(1)}
//                     </span>
//                     <div className="flex items-center">
//                       {renderStars(stats.stats.averageRating, 'md')}
//                     </div>
//                   </dd>
//                 </dl>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white overflow-hidden shadow-lg rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <Users className="h-6 w-6 text-blue-600" />
//               </div>
//               <div className="ml-5 w-0 flex-1">
//                 <dl>
//                   <dt className="text-sm font-medium text-gray-500 truncate">Total Reviews</dt>
//                   <dd className="text-2xl font-bold text-gray-900">{stats.stats.totalRatings}</dd>
//                 </dl>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white overflow-hidden shadow-lg rounded-lg">
//           <div className="p-5">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <TrendingUp className="h-6 w-6 text-green-600" />
//               </div>
//               <div className="ml-5 w-0 flex-1">
//                 <dl>
//                   <dt className="text-sm font-medium text-gray-500 truncate">Store Status</dt>
//                   <dd className="text-sm font-medium text-green-600">Active</dd>
//                 </dl>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Rating Distribution */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white shadow-lg rounded-lg p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-6">Rating Distribution</h3>
//           <div className="space-y-4">
//             {getRatingDistribution().reverse().map(({ rating, count, percentage }) => (
//               <div key={rating} className="flex items-center space-x-3">
//                 <div className="flex items-center space-x-1 w-12">
//                   <span className="text-sm font-medium">{rating}</span>
//                   <Star className="h-4 w-4 text-yellow-400 fill-current" />
//                 </div>
//                 <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
//                   <div
//                     className="h-full bg-yellow-400 transition-all duration-300"
//                     style={{ width: `${percentage}%` }}
//                   ></div>
//                 </div>
//                 <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Store Details */}
//         <div className="bg-white shadow-lg rounded-lg p-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-6">Store Information</h3>
//           <div className="space-y-4">
//             <div>
//               <label className="text-sm font-medium text-gray-500">Store Name</label>
//               <p className="text-gray-900">{stats.store.name}</p>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-gray-500">Email</label>
//               <p className="text-gray-900">{stats.store.email}</p>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-gray-500">Address</label>
//               <p className="text-gray-900">{stats.store.address}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recent Reviews */}
//       <div className="bg-white shadow-lg rounded-lg p-6">
//         <h3 className="text-lg font-medium text-gray-900 mb-6">Recent Reviews</h3>
//         {stats.recentRatings.length === 0 ? (
//           <div className="text-center py-8">
//             <Star className="mx-auto h-12 w-12 text-gray-400" />
//             <h3 className="mt-2 text-sm font-medium text-gray-900">No reviews yet</h3>
//             <p className="mt-1 text-sm text-gray-500">
//               Your store hasn't received any reviews yet.
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {stats.recentRatings.map((review) => (
//               <div key={review._id} className="border border-gray-200 rounded-lg p-4">
//                 <div className="flex items-start justify-between mb-2">
//                   <div className="flex items-center space-x-3">
//                     <div className="flex items-center space-x-1">
//                       {renderStars(review.rating, 'sm')}
//                     </div>
//                     <span className="font-medium text-gray-900">{review.userId.name}</span>
//                   </div>
//                   <div className="flex items-center text-sm text-gray-500">
//                     <Calendar className="h-4 w-4 mr-1" />
//                     {new Date(review.createdAt).toLocaleDateString()}
//                   </div>
//                 </div>
//                 {review.comment && (
//                   <p className="text-gray-600 text-sm mt-2">{review.comment}</p>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StoreDashboard;

import React, { useState, useEffect } from 'react';
import { Star, Users, TrendingUp, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface StoreStats {
  store: {
    _id: string;
    name: string;
    email: string;
    address: string;
    averageRating: number;
    totalRatings: number;
  };
  stats: {
    totalRatings: number;
    averageRating: number;
  };
  ratingDistribution: Array<{ _id: number; count: number }>;
  recentRatings: Array<{
    _id: string;
    rating: number;
    comment: string;
    createdAt: string;
    userId: {
      name: string;
    };
  }>;
}

const StoreDashboard: React.FC = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState<StoreStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStoreStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchStoreStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/dashboard/store-stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch store stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'sm') => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const sizeClass = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className={`${sizeClass} text-yellow-400 fill-current`} />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <Star className={`${sizeClass} text-gray-300`} />
            <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
              <Star className={`${sizeClass} text-yellow-400 fill-current`} />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className={`${sizeClass} text-gray-300`} />);
      }
    }
    return stars;
  };

  const getRatingDistribution = () => {
    const distribution = [1, 2, 3, 4, 5].map((rating) => {
      const found = stats?.ratingDistribution.find((item) => item._id === rating);
      return { rating, count: found?.count || 0 };
    });

    const maxCount = Math.max(...distribution.map((item) => item.count));

    return distribution.map((item) => ({
      ...item,
      percentage: maxCount > 0 ? (item.count / maxCount) * 100 : 0,
    }));
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (!stats)
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Failed to load dashboard data</p>
      </div>
    );

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{stats.store.name}</h1>
        <p className="text-gray-600">Store Dashboard & Analytics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow-lg rounded-lg">
          <div className="p-5 flex items-center">
            <Star className="h-6 w-6 text-yellow-600 flex-shrink-0" />
            <div className="ml-5">
              <dt className="text-sm font-medium text-gray-500 truncate">Average Rating</dt>
              <dd className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900">{stats.stats.averageRating.toFixed(1)}</span>
                <div className="flex items-center">{renderStars(stats.stats.averageRating, 'md')}</div>
              </dd>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-lg">
          <div className="p-5 flex items-center">
            <Users className="h-6 w-6 text-blue-600 flex-shrink-0" />
            <div className="ml-5">
              <dt className="text-sm font-medium text-gray-500 truncate">Total Reviews</dt>
              <dd className="text-2xl font-bold text-gray-900">{stats.stats.totalRatings}</dd>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-lg">
          <div className="p-5 flex items-center">
            <TrendingUp className="h-6 w-6 text-green-600 flex-shrink-0" />
            <div className="ml-5">
              <dt className="text-sm font-medium text-gray-500 truncate">Store Status</dt>
              <dd className="text-sm font-medium text-green-600">Active</dd>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Rating Distribution</h3>
          <div className="space-y-4">
            {getRatingDistribution()
              .reverse()
              .map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1 w-12">
                    <span className="text-sm font-medium">{rating}</span>
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div className="h-full bg-yellow-400 transition-all duration-300" style={{ width: `${percentage}%` }}></div>
                  </div>
                  <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Store Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Store Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Store Name</label>
              <p className="text-gray-900">{stats.store.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900">{stats.store.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Address</label>
              <p className="text-gray-900">{stats.store.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Recent Reviews</h3>
        {stats.recentRatings.length === 0 ? (
          <div className="text-center py-8">
            <Star className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No reviews yet</h3>
            <p className="mt-1 text-sm text-gray-500">Your store hasn't received any reviews yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {stats.recentRatings.map((review) => (
              <div key={review._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">{renderStars(review.rating, 'sm')}</div>
                    <span className="font-medium text-gray-900">{review.userId.name}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(review.createdAt).toLocaleDateString()}
                  </div>
                </div>
                {review.comment && <p className="text-gray-600 text-sm mt-2">{review.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreDashboard;
