import { useState } from 'react';
import './ColorPicker.css';

export default function ColorPicker({ 
  colors = {}, 
  onColorChange,
  helmetParts = ['shell', 'visor', 'trim', 'logo']
}) {
  const [localColors, setLocalColors] = useState({
    shell: colors.shell || '#1a1a1a',
    visor: colors.visor || '#0088ff',
    trim: colors.trim || '#ff6600',
    logo: colors.logo || '#ffffff',
    ...colors
  });

  const partLabels = {
    shell: 'Shell',
    visor: 'Visor',
    trim: 'Trim',
    logo: 'Logo'
  };

  const handleColorChange = (part, color) => {
    const newColors = {
      ...localColors,
      [part]: color
    };
    setLocalColors(newColors);
    if (onColorChange) {
      onColorChange(newColors);
    }
  };

  const presetColors = [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff', '#ff6600', '#0088ff',
    '#9900cc', '#ff0099', '#333333', '#666666', '#cccccc'
  ];

  return (
    <div className="color-picker">
      <h3 className="color-picker-title">Color Customization</h3>
      
      {helmetParts.map((part) => (
        <div key={part} className="color-picker-item">
          <label className="color-picker-label">
            {partLabels[part] || part.charAt(0).toUpperCase() + part.slice(1)}
          </label>
          
          <div className="color-picker-controls">
            <input
              type="color"
              value={localColors[part] || '#000000'}
              onChange={(e) => handleColorChange(part, e.target.value)}
              className="color-input"
            />
            <input
              type="text"
              value={localColors[part] || '#000000'}
              onChange={(e) => {
                if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                  handleColorChange(part, e.target.value);
                }
              }}
              className="color-text-input"
              placeholder="#000000"
            />
          </div>
          
          <div className="preset-colors">
            {presetColors.map((presetColor) => (
              <button
                key={presetColor}
                className="preset-color-btn"
                style={{ backgroundColor: presetColor }}
                onClick={() => handleColorChange(part, presetColor)}
                title={presetColor}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

