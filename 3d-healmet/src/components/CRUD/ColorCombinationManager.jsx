import { useState, useEffect } from 'react';
import { colorCombinationService } from '../../services/storageService';
import './ColorCombinationManager.css';

export default function ColorCombinationManager({ onSelectCombination }) {
  const [combinations, setCombinations] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadCombinations();
  }, []);

  const loadCombinations = async () => {
    try {
      const allCombinations = await colorCombinationService.getAll();
      setCombinations(allCombinations);
    } catch (error) {
      console.error('Error loading color combinations:', error);
      setMessage({ type: 'error', text: 'Failed to load color combinations' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleSave = async (combination) => {
    if (!combination.name || !combination.name.trim()) {
      setMessage({ type: 'error', text: 'Please provide a name for the color combination' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    try {
      const saved = await colorCombinationService.create(combination);
      if (saved) {
        setMessage({ type: 'success', text: 'Color combination saved successfully!' });
        await loadCombinations();
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        return true;
      }
    } catch (error) {
      console.error('Error saving color combination:', error);
      setMessage({ type: 'error', text: 'Failed to save color combination' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return false;
    }
  };

  const handleUpdate = async () => {
    if (!editName.trim()) {
      setMessage({ type: 'error', text: 'Name cannot be empty' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    try {
      const updated = await colorCombinationService.update(editingId, { name: editName });
      if (updated) {
        setMessage({ type: 'success', text: 'Color combination updated successfully!' });
        await loadCombinations();
        setEditingId(null);
        setEditName('');
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    } catch (error) {
      console.error('Error updating color combination:', error);
      setMessage({ type: 'error', text: 'Failed to update color combination' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this color combination?')) {
      try {
        const success = await colorCombinationService.delete(id);
        if (success) {
          setMessage({ type: 'success', text: 'Color combination deleted successfully!' });
          await loadCombinations();
          setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        }
      } catch (error) {
        console.error('Error deleting color combination:', error);
        setMessage({ type: 'error', text: 'Failed to delete color combination' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    }
  };

  const handleSelect = (combination) => {
    if (onSelectCombination) {
      onSelectCombination(combination.colors);
    }
  };

  const startEdit = (combination) => {
    setEditingId(combination.id);
    setEditName(combination.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  return (
    <div className="color-combo-manager">
      <h3>Saved Color Combinations</h3>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="combinations-list">
        {combinations.length === 0 ? (
          <div className="empty-state">
            <p>No color combinations saved yet.</p>
            <p className="hint">Save your first combination from the Showroom!</p>
          </div>
        ) : (
          combinations.map((combo) => (
            <div key={combo._id || combo.id} className="combo-card">
              {editingId === (combo._id || combo.id) ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="edit-input"
                    placeholder="Combination name"
                  />
                  <div className="edit-actions">
                    <button onClick={handleUpdate} className="save-edit-btn">
                      ✓ Save
                    </button>
                    <button onClick={cancelEdit} className="cancel-edit-btn">
                      ✕ Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="combo-header">
                    <h4>{combo.name}</h4>
                    <span className="combo-date">
                      {new Date(combo.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="combo-colors">
                    {Object.entries(combo.colors || {}).map(([part, color]) => (
                      <div key={part} className="combo-color-item">
                        <span className="color-part">{part}</span>
                        <div
                          className="color-preview"
                          style={{ backgroundColor: color }}
                        />
                        <span className="color-value">{color}</span>
                      </div>
                    ))}
                  </div>
                  <div className="combo-actions">
                    <button
                      className="select-btn"
                      onClick={() => handleSelect(combo)}
                    >
                      🎨 Apply
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(combo)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(combo._id || combo.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Export function to save from external components
export const saveColorCombination = (name, colors) => {
  return colorCombinationService.create({ name, colors });
};

