import React, { useState } from 'react';
import './App.css';

function App() {
  const [hex, setHex] = useState('');
  const [result, setResult] = useState('');

  const hexToRgb = (hex) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullRegex = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;

    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);

    const result = fullRegex.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setHex(value);

    if (value.length === 7 && value.startsWith('#')) {
      const rgb = hexToRgb(value);
      if (rgb) {
        const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        setResult(rgbString);
        document.body.style.backgroundColor = value; 
        return;
      }
    }

    if (value.length === 7) {
      setResult('Ошибка!');
      document.body.style.backgroundColor = '#ff6347'; 
    } else {
      setResult(''); 
    }
  };

  return (
    <div className="App">
      <div className="converter">
        <input
          type="text"
          value={hex}
          onChange={handleChange}
          placeholder="#000000"
          maxLength={7} 
        />
        {result && (
          <div className={`result ${result === 'Ошибка!' ? 'error' : 'success'}`}>
            {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;