import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Save } from 'lucide-react';
import BasicInfoStep from './wizard-steps/BasicInfoStep';
import DateTimeStep from './wizard-steps/DateTimeStep';
import TicketsStep from './wizard-steps/TicketsStep';
import MediaStep from './wizard-steps/MediaStep';

const EventWizard = ({ eventData, updateEventData, currentStep, nextStep, prevStep, publishEvent }) => {
  const steps = [
    { number: 1, title: 'Basic Info', component: BasicInfoStep },
    { number: 2, title: 'Date & Location', component: DateTimeStep },
    { number: 3, title: 'Tickets', component: TicketsStep },
    { number: 4, title: 'Media', component: MediaStep }
  ];

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="max-w-4xl mx-auto bg-glass-dark rounded-3xl p-8 gold-border">
      {/* Progress Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          {steps.map((step) => (
            <div key={step.number} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                currentStep >= step.number 
                  ? 'bg-gold-accent border-gold-accent text-dark-bg' 
                  : 'border-gray-600 text-gray-400'
              }`}>
                {step.number}
              </div>
              <span className={`hidden sm:block ${
                currentStep >= step.number ? 'text-white' : 'text-gray-400'
              }`}>
                {step.title}
              </span>
              {step.number < steps.length && (
                <div className="w-8 h-px bg-gray-600 mx-2" />
              )}
            </div>
          ))}
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 border border-gold-accent/50 rounded-lg text-gold-accent">
          <Save className="w-4 h-4" />
          Save Draft
        </button>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <CurrentStepComponent 
            data={eventData} 
            updateData={updateEventData} 
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {currentStep < steps.length ? (
          <button
            onClick={nextStep}
            className="flex items-center gap-2 px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={publishEvent}
            className="px-6 py-3 bg-gradient-to-r from-gold-accent to-neon-cyan text-dark-bg font-bold rounded-xl"
          >
            Publish Event
          </button>
        )}
      </div>
    </div>
  );
};

export default EventWizard;