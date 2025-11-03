import { motion } from 'framer-motion';

const BasicInfoStep = ({ data, updateData }) => {
  const categories = [
    { value: 'music', label: '🎵 Music' },
    { value: 'conference', label: '💼 Conference' },
    { value: 'workshop', label: '🔧 Workshop' },
    { value: 'sports', label: '⚽ Sports' },
    { value: 'food', label: '🍕 Food' },
    { value: 'tech', label: '💻 Tech' },
    { value: 'business', label: '💼 Business' },
    { value: 'arts', label: '🎨 Arts' }
  ];

  const eventTypes = [
    { value: 'in-person', label: '📍 In-Person' },
    { value: 'online', label: '🌐 Online' },
    { value: 'hybrid', label: '🔀 Hybrid' }
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white mb-2">Basic Information</h2>
        <p className="text-gray-400">Tell us about your event</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-white font-semibold mb-2">Event Title</label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => updateData({ title: e.target.value })}
              placeholder="Enter event title"
              className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Category</label>
            <select
              value={data.category}
              onChange={(e) => updateData({ category: e.target.value })}
              className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Event Type</label>
            <div className="grid grid-cols-3 gap-3">
              {eventTypes.map(type => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => updateData({ type: type.value })}
                  className={`p-3 border rounded-xl text-center transition-all ${
                    data.type === type.value
                      ? 'border-gold-accent bg-gold-accent/20 text-gold-accent'
                      : 'border-white/20 text-gray-400 hover:border-white/40'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder="Describe your event in detail..."
            rows="8"
            className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent resize-none"
          />
          <div className="text-right text-sm text-gray-400 mt-2">
            {data.description.length}/2000 characters
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoStep;