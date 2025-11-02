import { useState, useEffect, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Helmet3D from './Helmet3D';
import ColorPicker from './ColorPicker';
import ColorCombinationManager from '../CRUD/ColorCombinationManager';
import { helmetService, colorCombinationService } from '../../services/storageService';
import './ShowroomDisplay.css';

export default function ShowroomDisplay() {
  const [helmets, setHelmets] = useState([]);
  const [selectedHelmet, setSelectedHelmet] = useState(null);
  const [colors, setColors] = useState({
    shell: '#1a1a1a',
    visor: '#0088ff',
    trim: '#ff6600',
    logo: '#ffffff'
  });
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    const loadHelmets = async () => {
      try {
        const allHelmets = await helmetService.getAll();
        setHelmets(allHelmets);
        
        if (allHelmets.length > 0) {
          // If no helmet selected or selected helmet was deleted, select first one
          if (!selectedHelmet || !allHelmets.find(h => h._id === selectedHelmet._id)) {
            setSelectedHelmet(allHelmets[0]);
            if (allHelmets[0].defaultColors) {
              setColors(allHelmets[0].defaultColors);
            }
          }
        } else {
          setSelectedHelmet(null);
        }
      } catch (error) {
        console.error('Error loading helmets:', error);
      }
    };

    loadHelmets();
    
    // Refresh helmets when window regains focus (in case added from another tab/page)
    const handleFocus = () => loadHelmets();
    window.addEventListener('focus', handleFocus);
    
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const handleColorChange = (newColors) => {
    setColors(newColors);
  };

  const handleHelmetChange = (helmet) => {
    setSelectedHelmet(helmet);
    if (helmet.defaultColors) {
      setColors(helmet.defaultColors);
    }
  };

  const handleSaveColorCombination = async () => {
    const name = prompt('Enter a name for this color combination:');
    if (name && name.trim()) {
      try {
        const saved = await colorCombinationService.create({
          name: name.trim(),
          colors: { ...colors }
        });
        if (saved) {
          alert(`Color combination "${name}" saved successfully!`);
        }
      } catch (error) {
        console.error('Error saving color combination:', error);
        alert('Failed to save color combination');
      }
    }
  };

  const handleSelectColorCombination = (selectedColors) => {
    setColors(selectedColors);
  };

  return (
    <div className="showroom-container">
      <div className="showroom-header">
        <h1 className="showroom-title">Helmet Showroom</h1>
        <div className="showroom-controls">
          <button
            className={`control-btn ${isRotating ? 'active' : ''}`}
            onClick={() => setIsRotating(!isRotating)}
          >
            {isRotating ? '⏸ Stop Rotation' : '▶ Auto Rotate'}
          </button>
        </div>
      </div>

      <div className="showroom-content">
        {/* Helmet Selector Sidebar */}
        {helmets.length > 0 && (
          <div className="helmet-selector">
            <h3>Select Helmet</h3>
            <div className="helmet-list">
              {helmets.map((helmet) => (
                <button
                  key={helmet._id || helmet.id}
                  className={`helmet-item ${selectedHelmet?._id === helmet._id || selectedHelmet?.id === helmet.id ? 'active' : ''}`}
                  onClick={() => handleHelmetChange(helmet)}
                >
                  {helmet.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main 3D Viewport */}
        <div className="showroom-viewport">
          <div className="helmet-3d-container">
            {selectedHelmet ? (
              <Suspense fallback={
                <div className="no-helmet-message">
                  <p>Loading 3D model...</p>
                </div>
              }>
                <Helmet3D
                  modelPath={selectedHelmet.modelPath || '/models/helmet.glb'}
                  colors={colors}
                  isRotating={isRotating}
                  enableControls={true}
                />
              </Suspense>
            ) : (
              <div className="no-helmet-message">
                <p>No helmet selected</p>
                <p className="hint">Add a helmet in the Helmet Manager</p>
                <Link 
                  to="/helmets"
                  className="go-to-manager-btn"
                >
                  Go to Helmet Manager
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Color Picker Panel */}
        <div className="color-panel">
          <ColorPicker
            colors={colors}
            onColorChange={handleColorChange}
            helmetParts={['shell', 'visor', 'trim', 'logo']}
          />
          <div className="save-section">
            <button
              className="save-btn"
              onClick={handleSaveColorCombination}
            >
              💾 Save Color Combination
            </button>
          </div>
          <div className="color-combo-section">
            <ColorCombinationManager 
              onSelectCombination={handleSelectColorCombination}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

