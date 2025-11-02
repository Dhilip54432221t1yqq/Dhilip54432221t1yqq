import { useState, useEffect } from 'react';
import './HelmetForm.css';

export default function HelmetForm({ helmet, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    modelPath: '',
    defaultColors: {
      shell: '#1a1a1a',
      visor: '#0088ff',
      trim: '#ff6600',
      logo: '#ffffff'
    }
  });

  useEffect(() => {
    if (helmet) {
      setFormData({
        name: helmet.name || '',
        description: helmet.description || '',
        modelPath: helmet.modelPath || '',
        defaultColors: helmet.defaultColors || {
          shell: '#1a1a1a',
          visor: '#0088ff',
          trim: '#ff6600',
          logo: '#ffffff'
        }
      });
    }
  }, [helmet]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleColorChange = (part, color) => {
    setFormData(prev => ({
      ...prev,
      defaultColors: {
        ...prev.defaultColors,
        [part]: color
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form className="helmet-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Helmet Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter helmet name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          placeholder="Enter helmet description"
        />
      </div>

      <div className="form-group">
        <label htmlFor="modelPath">3D Model Path/URL *</label>
        <input
          type="text"
          id="modelPath"
          name="modelPath"
          value={formData.modelPath}
          onChange={handleChange}
          required
          placeholder="/models/helmet.glb or https://..."
        />
      </div>

      <div className="form-group">
        <label>Default Colors</label>
        <div className="color-inputs">
          {Object.entries(formData.defaultColors).map(([part, color]) => (
            <div key={part} className="color-input-group">
              <label className="color-label">
                {part.charAt(0).toUpperCase() + part.slice(1)}
              </label>
              <div className="color-input-row">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => handleColorChange(part, e.target.value)}
                />
                <input
                  type="text"
                  value={color}
                  onChange={(e) => {
                    if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                      handleColorChange(part, e.target.value);
                    }
                  }}
                  placeholder="#000000"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {helmet ? 'Update' : 'Create'} Helmet
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

