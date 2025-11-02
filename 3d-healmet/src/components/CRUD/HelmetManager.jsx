import { useState, useEffect } from 'react';
import { helmetService } from '../../services/storageService';
import HelmetForm from './HelmetForm';
import './HelmetManager.css';

export default function HelmetManager() {
  const [helmets, setHelmets] = useState([]);
  const [editingHelmet, setEditingHelmet] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadHelmets();
  }, []);

  const loadHelmets = async () => {
    try {
      const allHelmets = await helmetService.getAll();
      setHelmets(allHelmets);
    } catch (error) {
      console.error('Error loading helmets:', error);
      setMessage({ type: 'error', text: 'Failed to load helmets' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleCreate = () => {
    setEditingHelmet(null);
    setShowForm(true);
    setMessage({ type: '', text: '' });
  };

  const handleEdit = (helmet) => {
    setEditingHelmet(helmet);
    setShowForm(true);
    setMessage({ type: '', text: '' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this helmet?')) {
      try {
        const success = await helmetService.delete(id);
        if (success) {
          setMessage({ type: 'success', text: 'Helmet deleted successfully!' });
          await loadHelmets();
          setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        }
      } catch (error) {
        console.error('Error deleting helmet:', error);
        setMessage({ type: 'error', text: 'Failed to delete helmet' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    }
  };

  const handleSave = async (formData) => {
    try {
      let result;
      if (editingHelmet) {
        result = await helmetService.update(editingHelmet._id || editingHelmet.id, formData);
        setMessage({ 
          type: result ? 'success' : 'error', 
          text: result ? 'Helmet updated successfully!' : 'Failed to update helmet' 
        });
      } else {
        result = await helmetService.create(formData);
        setMessage({ 
          type: result ? 'success' : 'error', 
          text: result ? 'Helmet created successfully!' : 'Failed to create helmet' 
        });
      }

      if (result) {
        await loadHelmets();
        setShowForm(false);
        setEditingHelmet(null);
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    } catch (error) {
      console.error('Error saving helmet:', error);
      setMessage({ type: 'error', text: 'Failed to save helmet' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingHelmet(null);
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="helmet-manager">
      <div className="manager-header">
        <h2>Helmet Manager</h2>
        <button className="create-btn" onClick={handleCreate}>
          + Add New Helmet
        </button>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {showForm && (
        <div className="form-container">
          <HelmetForm
            helmet={editingHelmet}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      )}

      <div className="helmets-list">
        {helmets.length === 0 ? (
          <div className="empty-state">
            <p>No helmets found. Create your first helmet!</p>
          </div>
        ) : (
          helmets.map((helmet) => (
            <div key={helmet._id || helmet.id} className="helmet-card">
              <div className="helmet-card-content">
                <h3>{helmet.name}</h3>
                {helmet.description && (
                  <p className="helmet-description">{helmet.description}</p>
                )}
                <div className="helmet-info">
                  <span className="info-label">Model:</span>
                  <span className="info-value">{helmet.modelPath}</span>
                </div>
              </div>
              <div className="helmet-card-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(helmet)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(helmet._id || helmet.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

