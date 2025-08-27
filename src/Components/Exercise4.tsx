import React, { useState, useCallback, type ChangeEvent } from 'react';

function ColorPicker() {
  const [color, setColor] = useState('#000000'); // Màu mặc định: đen

  const handleChangeColor = useCallback((e:ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  }, []);

  return (
    <div>
        <h2>Bai 4</h2>
      <h2>Color Picker</h2>
      <input type="color" value={color} onChange={handleChangeColor} />
      <p>Màu đã chọn: <span style={{ color }}>{color}</span></p>
      <div
        style={{
          marginTop: '10px',
          width: '100px',
          height: '100px',
          backgroundColor: color,
          border: '1px solid #ccc'
        }}
      />
    </div>
  );
}

export default ColorPicker;
