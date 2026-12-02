import React, { useEffect, useState } from 'react';

function PageTimer() {
  const [seconds, setSeconds] = useState(0);

 
  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  
  useEffect(() => {
    document.title = `Je bent er al ${seconds} seconden!`;
  }, [seconds]);

  return <p>Je bent al {seconds} seconden op deze pagina.</p>;
}

export default PageTimer;