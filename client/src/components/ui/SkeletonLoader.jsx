export const SkeletonLoader = ({ count = 6, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-space-gray rounded-2xl p-6 animate-pulse"
        >
          <div className="bg-dark-bg/50 rounded-xl h-48 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-dark-bg/50 rounded w-3/4"></div>
            <div className="h-3 bg-dark-bg/50 rounded w-1/2"></div>
            <div className="h-3 bg-dark-bg/50 rounded w-2/3"></div>
            <div className="flex justify-between pt-4">
              <div className="h-6 bg-dark-bg/50 rounded w-20"></div>
              <div className="h-8 bg-dark-bg/50 rounded w-24"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;