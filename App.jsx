import React, { useState } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return current !== 0 ? prev / current : 'Error';
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (!newNumber) {
      const newDisplay = display.length > 1 ? display.slice(0, -1) : '0';
      setDisplay(newDisplay);
      if (newDisplay === '0') setNewNumber(true);
    }
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
    setNewNumber(true);
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  const Button = ({ value, onClick, span = 1, color = '#f0f0f0', textColor = '#333' }) => (
    <button
      onClick={onClick}
      style={{
        gridColumn: span > 1 ? `span ${span}` : 'auto',
        padding: '20px',
        fontSize: '20px',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '10px',
        background: color,
        color: textColor,
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
      }}
    >
      {value}
    </button>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <div style={{
          background: '#1a1a1a',
          borderRadius: '15px',
          padding: '30px 20px',
          marginBottom: '20px',
          minHeight: '80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'flex-end'
        }}>
          {operation && previousValue !== null && (
            <div style={{
              fontSize: '16px',
              color: '#888',
              marginBottom: '5px'
            }}>
              {previousValue} {operation}
            </div>
          )}
          <div style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: 'white',
            wordBreak: 'break-all',
            textAlign: 'right'
          }}>
            {display.length > 12 ? display.slice(0, 12) + '...' : display}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px'
        }}>
          <Button value="C" onClick={handleClear} color="#ff6b6b" textColor="white" />
          <Button value="⌫" onClick={handleBackspace} color="#ffa502" textColor="white" />
          <Button value="%" onClick={handlePercentage} color="#ffa502" textColor="white" />
          <Button value="÷" onClick={() => handleOperation('÷')} color="#667eea" textColor="white" />

          <Button value="7" onClick={() => handleNumber('7')} />
          <Button value="8" onClick={() => handleNumber('8')} />
          <Button value="9" onClick={() => handleNumber('9')} />
          <Button value="×" onClick={() => handleOperation('×')} color="#667eea" textColor="white" />

          <Button value="4" onClick={() => handleNumber('4')} />
          <Button value="5" onClick={() => handleNumber('5')} />
          <Button value="6" onClick={() => handleNumber('6')} />
          <Button value="-" onClick={() => handleOperation('-')} color="#667eea" textColor="white" />

          <Button value="1" onClick={() => handleNumber('1')} />
          <Button value="2" onClick={() => handleNumber('2')} />
          <Button value="3" onClick={() => handleNumber('3')} />
          <Button value="+" onClick={() => handleOperation('+')} color="#667eea" textColor="white" />

          <Button value="±" onClick={handleToggleSign} />
          <Button value="0" onClick={() => handleNumber('0')} />
          <Button value="." onClick={handleDecimal} />
          <Button value="=" onClick={handleEquals} color="#51cf66" textColor="white" />
        </div>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          background: '#f8f9fa',
          borderRadius: '10px',
          fontSize: '12px',
          color: '#666',
          textAlign: 'center'
        }}>
          <strong>Simple Calculator</strong>
          <br />
          Supports basic arithmetic operations
        </div>
      </div>
    </div>
  );
}

export default App;