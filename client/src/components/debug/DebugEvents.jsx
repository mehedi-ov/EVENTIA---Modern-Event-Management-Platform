import { useState } from 'react';
import { seedSampleEvents } from '../../utils/seedEvents';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const DebugEvents = () => {
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();

  const handleSeedEvents = async () => {
    if (!currentUser) {
      toast.error('Please log in first');
      return;
    }

    setLoading(true);
    try {
      const result = await seedSampleEvents(currentUser.uid);
      if (result.success) {
        toast.success('Sample events created successfully! Refresh the page to see them.');
      } else {
        toast.error('Failed to create sample events: ' + result.error);
      }
    } catch (error) {
      toast.error('Error creating sample events: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={handleSeedEvents}
        disabled={loading}
        className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 disabled:opacity-50"
      >
        {loading ? 'Creating Events...' : 'Add Sample Events'}
      </button>
    </div>
  );
};

export default DebugEvents;