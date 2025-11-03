import { motion } from 'framer-motion';

const DateTimeStep = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white mb-2">Date & Location</h2>
        <p className="text-gray-400">When and where is your event happening?</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-white font-semibold mb-2">Start Date & Time</label>
            <input
              type="datetime-local"
              value={data.dateTime.start}
              onChange={(e) => updateData({ 
                dateTime: { ...data.dateTime, start: e.target.value } 
              })}
              className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">End Date & Time</label>
            <input
              type="datetime-local"
              value={data.dateTime.end}
              onChange={(e) => updateData({ 
                dateTime: { ...data.dateTime, end: e.target.value } 
              })}
              className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
            />
          </div>
        </div>

        <div className="space-y-4">
          {data.type !== 'online' && (
            <>
              <div>
                <label className="block text-white font-semibold mb-2">Venue Name</label>
                <input
                  type="text"
                  value={data.location.venue}
                  onChange={(e) => updateData({ 
                    location: { 
                      ...data.location, 
                      venue: e.target.value 
                    } 
                  })}
                  placeholder="Enter venue name"
                  className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white font-semibold mb-2">City</label>
                  <input
                    type="text"
                    value={data.location.address.city}
                    onChange={(e) => updateData({ 
                      location: { 
                        ...data.location, 
                        address: { 
                          ...data.location.address, 
                          city: e.target.value 
                        } 
                      } 
                    })}
                    placeholder="City"
                    className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Country</label>
                  <input
                    type="text"
                    value={data.location.address.country}
                    onChange={(e) => updateData({ 
                      location: { 
                        ...data.location, 
                        address: { 
                          ...data.location.address, 
                          country: e.target.value 
                        } 
                      } 
                    })}
                    placeholder="Country"
                    className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
                  />
                </div>
              </div>
            </>
          )}

          {data.type !== 'in-person' && (
            <div>
              <label className="block text-white font-semibold mb-2">Online Event URL</label>
              <input
                type="url"
                value={data.location.onlineUrl}
                onChange={(e) => updateData({ 
                  location: { 
                    ...data.location, 
                    onlineUrl: e.target.value 
                  } 
                })}
                placeholder="https://..."
                className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateTimeStep;