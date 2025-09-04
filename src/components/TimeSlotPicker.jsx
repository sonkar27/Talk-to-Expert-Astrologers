import React, { useState, useEffect } from 'react';

const TimeSlotPicker = ({ onSelectDateTime, astrologerId, selectedDate }) => {
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  // Generate time slots from 9 AM to 9 PM
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
    }
    return slots;
  };

  useEffect(() => {
    if (selectedDate) {
      setSelectedTime(null);
      onSelectDateTime(null);
      // In a real app, you would fetch available slots from the API
      // For now, we'll simulate available slots
      setAvailableSlots(generateTimeSlots().filter(() => Math.random() > 0.3));
    }
  }, [selectedDate, astrologerId]);

  const handleDateChange = (date) => {
    setSelectedTime(null);
    onSelectDateTime(null);
    // Trigger parent component to update selected date
    if (onSelectDateTime) {
      onSelectDateTime(null);
    }
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    if (selectedDate) {
      const dateTime = new Date(selectedDate);
      const [hours, minutes] = time.split(':');
      dateTime.setHours(parseInt(hours));
      dateTime.setMinutes(parseInt(minutes));
      onSelectDateTime(dateTime);
    }
  };

  const isTimeSlotAvailable = (time) => {
    return availableSlots.includes(time);
  };

  const isTimeSlotPast = (time) => {
    if (!selectedDate) return false;
    const now = new Date();
    const selectedDateTime = new Date(selectedDate);
    const [hours, minutes] = time.split(':');
    selectedDateTime.setHours(parseInt(hours));
    selectedDateTime.setMinutes(parseInt(minutes));
    return selectedDateTime < now;
  };

  const getTimeSlotStatus = (time) => {
    if (isTimeSlotPast(time)) return 'past';
    if (!isTimeSlotAvailable(time)) return 'unavailable';
    return 'available';
  };

  const getTimeSlotClasses = (time) => {
    const status = getTimeSlotStatus(time);
    const baseClasses = 'py-2 sm:py-3 px-3 sm:px-4 rounded-lg text-center font-semibold transition-colors duration-200 text-sm sm:text-base touch-target';
    
    switch (status) {
      case 'past':
        return `${baseClasses} bg-gray-300 text-gray-500 cursor-not-allowed`;
      case 'unavailable':
        return `${baseClasses} bg-gray-200 text-gray-400 cursor-not-allowed`;
      case 'available':
        return selectedTime === time 
          ? `${baseClasses} bg-primary-500 text-white shadow-lg` 
          : `${baseClasses} bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <label className="block text-gray-700 text-sm sm:text-base font-bold mb-2">
          Select Date
        </label>
        <input 
          type="date" 
          value={selectedDate ? selectedDate.toISOString().split('T')[0] : ''}
          onChange={(e) => handleDateChange(new Date(e.target.value))}
          min={new Date().toISOString().split('T')[0]}
          className="shadow appearance-none border rounded w-full py-2 sm:py-3 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline text-sm sm:text-base"
        />
      </div>
      
      {selectedDate && (
        <div>
          <label className="block text-gray-700 text-sm sm:text-base font-bold mb-2">
            Select Time
          </label>
          {loading ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="py-2 sm:py-3 px-3 sm:px-4 rounded-lg bg-gray-200 animate-pulse">
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
              {generateTimeSlots().map(time => {
                const status = getTimeSlotStatus(time);
                const isDisabled = status === 'past' || status === 'unavailable';
                
                return (
                  <button 
                    key={time}
                    type="button"
                    onClick={() => !isDisabled && handleTimeSelect(time)}
                    disabled={isDisabled}
                    className={getTimeSlotClasses(time)}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          )}
          
          {/* Legend */}
          <div className="mt-3 flex flex-wrap gap-4 text-xs sm:text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary-500 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-200 rounded"></div>
              <span>Unavailable</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span>Past Time</span>
            </div>
          </div>
        </div>
      )}
      
      {selectedTime && (
        <div className="p-3 sm:p-4 bg-blue-50 rounded-lg">
          <p className="text-sm sm:text-base text-blue-800">
            <strong>Selected:</strong> {selectedDate?.toLocaleDateString()} at {selectedTime}
          </p>
        </div>
      )}
    </div>
  );
};

export default TimeSlotPicker;
