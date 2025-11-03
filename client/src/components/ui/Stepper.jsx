import { Check } from 'lucide-react';

const Stepper = ({ steps, currentStep, className = '' }) => {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isUpcoming = index > currentStep;

        return (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gold-accent border-gold-accent text-dark-bg'
                    : isCurrent
                    ? 'border-gold-accent bg-transparent text-gold-accent'
                    : 'border-gray-500 bg-transparent text-gray-500'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </div>
              <span
                className={`mt-2 text-sm font-medium transition-colors duration-300 ${
                  isCompleted || isCurrent
                    ? 'text-gold-accent'
                    : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${
                  isCompleted ? 'bg-gold-accent' : 'bg-gray-500'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;