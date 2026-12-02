import { useState, useEffect } from 'react';

const quotes = [
  'Zondag:  Quote 1',
  'Maandag: Quote 2',
  'Dinsdag: Quote 3',
  'Woensdag: Quote 4',
  'Donderdag: Quote 5',
  'Vrijdag: Quote 6 ',
  'Zaterdag: Quote 7',
];

function DayQuote() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    // 0 = zondag, 6 = zaterdag
    // Testen? Vervang new Date().getDay() tijdelijk door een getal van 0 t/m 6
    const day = new Date().getDay();
    setQuote(quotes[day]);
  }, []);

  return <p>{quote}</p>;
}

export default DayQuote;