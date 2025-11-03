import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReviewStore } from '../../store/reviewStore';
import { useAuth } from '../../context/AuthContext';
import { Star, MessageCircle, ThumbsUp, Flag } from 'lucide-react';
import toast from 'react-hot-toast';

const ReviewSection = ({ eventId }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const { reviews, loading, fetchReviews, addReview, getEventStats } = useReviewStore();
  const { currentUser } = useAuth();
  
  const eventReviews = reviews[eventId] || [];
  const stats = getEventStats(eventId);

  useEffect(() => {
    fetchReviews(eventId);
  }, [eventId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error('Please log in to leave a review');
      return;
    }
    
    if (newReview.rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    try {
      await addReview(eventId, newReview);
      setNewReview({ rating: 0, comment: '' });
      setShowReviewForm(false);
      toast.success('Review submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit review');
    }
  };

  const StarRating = ({ rating, onRatingChange, interactive = false }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : "div"}
            onClick={interactive ? () => onRatingChange(star) : undefined}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'
            }`}
          >
            <Star
              className={`w-6 h-6 ${
                star <= rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-400'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Reviews & Ratings</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="text-3xl font-bold text-white">{stats.averageRating}</div>
              <StarRating rating={Math.round(stats.averageRating)} />
            </div>
            <div className="text-gray-400">
              {stats.totalReviews} review{stats.totalReviews !== 1 ? 's' : ''}
            </div>
          </div>
        </div>

        {currentUser && (
          <button
            onClick={() => setShowReviewForm(true)}
            className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl hover:shadow-gold-glow transition-all"
          >
            Write a Review
          </button>
        )}
      </div>

      {/* Rating Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = stats.ratingDistribution[rating] || 0;
            const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
            
            return (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-white text-sm w-4">{rating}</span>
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                </div>
                <div className="flex-1 bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-gray-400 text-sm w-8">{count}</span>
              </div>
            );
          })}
        </div>

        {/* Add Review Form */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-dark-bg rounded-xl p-6 border border-gold-accent/30"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Write Your Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-white font-semibold mb-2">Your Rating</label>
                  <StarRating
                    rating={newReview.rating}
                    onRatingChange={(rating) => setNewReview({ ...newReview, rating })}
                    interactive
                  />
                </div>
                
                <div>
                  <label className="block text-white font-semibold mb-2">Your Review</label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Share your experience with this event..."
                    rows="4"
                    className="w-full p-3 bg-glass-dark border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent resize-none"
                  />
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl"
                  >
                    Submit Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-6 py-2 border border-gray-500 text-gray-400 rounded-xl hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-accent mx-auto"></div>
            <p className="text-gray-400 mt-2">Loading reviews...</p>
          </div>
        ) : eventReviews.length > 0 ? (
          eventReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border-b border-white/10 pb-6 last:border-0"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-full flex items-center justify-center">
                    <span className="text-dark-bg font-semibold text-sm">
                      {review.userDisplayName?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">{review.userDisplayName}</div>
                    <div className="text-gray-400 text-sm">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <StarRating rating={review.rating} />
              </div>
              
              <p className="text-gray-300 mb-4">{review.comment}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <button className="flex items-center gap-1 hover:text-gold-accent transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  Helpful ({review.helpful || 0})
                </button>
                <button className="flex items-center gap-1 hover:text-red-400 transition-colors">
                  <Flag className="w-4 h-4" />
                  Report
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-400">No reviews yet. Be the first to share your experience!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;