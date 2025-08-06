import React, { useState, useEffect } from 'react';

const DealOfTheDayTimer = () => {
  // Set the end date/time for the deal (adjust as needed)
  const endDate = new Date('2025-07-20T00:00:00'); // Change to your target date
  
  const calculateTimeLeft = () => {
    const difference = endDate - new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    // Update the countdown every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Cleanup the timer on component unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="deal-countdown" data-countdown="2025/06/20">
      <div className="single-countdown">
        <span className="single-countdown__time">
          {timeLeft.days && String(timeLeft.days).padStart(2, '0')}
        </span>
        <span className="single-countdown__text">Days</span>
      </div>
      <div className="single-countdown">
        <span className="single-countdown__time">
          {timeLeft.hours && String(timeLeft.hours).padStart(2, '0')}
        </span>
        <span className="single-countdown__text">Hours</span>
      </div>
      <div className="single-countdown">
        <span className="single-countdown__time">
          {timeLeft.minutes && String(timeLeft.minutes).padStart(2, '0')}
        </span>
        <span className="single-countdown__text">Minutes</span>
      </div>
      <div className="single-countdown">
        <span className="single-countdown__time">
          {timeLeft.seconds && String(timeLeft.seconds).padStart(2, '0')}
        </span>
        <span className="single-countdown__text">Seconds</span>
      </div>
    </div>
  );
};

export default DealOfTheDayTimer;
