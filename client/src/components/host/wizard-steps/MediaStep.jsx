import { motion } from 'framer-motion';
import { Upload, Image, Video, FileText } from 'lucide-react';

const MediaStep = ({ data, updateData }) => {
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    // In a real app, you would upload these files to a storage service
    const newImages = files.map(file => ({
      url: URL.createObjectURL(file),
      name: file.name,
      type: file.type
    }));
    
    updateData({ images: [...data.images, ...newImages] });
  };

  const removeImage = (index) => {
    const updatedImages = data.images.filter((_, i) => i !== index);
    updateData({ images: updatedImages });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white mb-2">Media & Final Details</h2>
        <p className="text-gray-400">Add images and finalize your event</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Upload */}
        <div className="bg-glass-dark rounded-2xl p-6 gold-border">
          <h3 className="text-xl font-bold text-white mb-4">Event Images</h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-gold-accent/50 transition-colors">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-white font-semibold mb-2">Upload Event Images</p>
              <p className="text-gray-400 text-sm mb-4">
                Drag and drop images or click to browse
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="inline-block px-6 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl cursor-pointer"
              >
                Choose Files
              </label>
            </div>

            {/* Image Preview */}
            {data.images.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {data.images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image.url}
                      alt={image.name}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 p-1 bg-red-500/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span className="text-white text-xs">×</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Final Details */}
        <div className="bg-glass-dark rounded-2xl p-6 neon-border">
          <h3 className="text-xl font-bold text-white mb-4">Final Details</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Event Tags</label>
              <input
                type="text"
                value={data.tags.join(', ')}
                onChange={(e) => updateData({ 
                  tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) 
                })}
                placeholder="music, festival, electronic, summer"
                className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
              />
              <p className="text-gray-400 text-sm mt-1">
                Separate tags with commas
              </p>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Additional Features</label>
              <div className="space-y-2">
                {[
                  { label: 'Food & Drinks Available', key: 'hasFood' },
                  { label: 'Wheelchair Accessible', key: 'isAccessible' },
                  { label: 'Parking Available', key: 'parkingAvailable' },
                  { label: 'Age Restricted (18+)', key: 'ageRestricted' }
                ].map(feature => (
                  <label key={feature.key} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={data.features[feature.key] || false}
                      onChange={(e) => updateData({
                        features: { ...data.features, [feature.key]: e.target.checked }
                      })}
                      className="w-4 h-4 text-gold-accent bg-dark-bg border-white/20 rounded focus:ring-gold-accent"
                    />
                    <span className="text-white">{feature.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Event Summary */}
            <div className="border-t border-white/10 pt-4">
              <h4 className="font-semibold text-white mb-3">Event Summary</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Event Type:</span>
                  <span className="capitalize">{data.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span className="capitalize">{data.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ticket Types:</span>
                  <span>{data.pricing.tickets.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Capacity:</span>
                  <span>{data.pricing.tickets.reduce((sum, ticket) => sum + ticket.quantity, 0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaStep;