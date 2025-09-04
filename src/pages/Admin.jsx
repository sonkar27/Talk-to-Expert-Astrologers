import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes, FaUsers, FaChartBar } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import { astrologersAPI } from '../services/apiService';



const Admin = () => {
  const navigate = useNavigate();
  const [astrologers, setAstrologers] = useState([]);
  const [newAstrologer, setNewAstrologer] = useState({ 
    name: '', 
    expertise: '', 
    rating: 0, 
    price: 0, 
    image: '',
    experience: '',
    email: '',
    specialties: [],
    available: true
  });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAstrologers();
  }, []);

  const loadAstrologers = async () => {
    try {
      setLoading(true);
      const response = await astrologersAPI.getAll();
      if (response && response.astrologers) {
        setAstrologers(response.astrologers);
      } else {
        setAstrologers([]);
      }
    } catch (error) {
      console.error('Failed to load astrologers:', error);
      setError('Failed to load astrologers data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newAstrologer.name || !newAstrologer.expertise) {
      setError('Name and expertise are required');
      return;
    }

    if (!newAstrologer.email || !newAstrologer.price) {
      setError('Email and hourly rate are required');
      return;
    }

    setLoading(true);
    try {
      const astrologerData = {
        name: newAstrologer.name,
        email: newAstrologer.email,
        expertise: newAstrologer.expertise,
        experience_years: parseInt(newAstrologer.experience) || 0,
        hourly_rate: parseFloat(newAstrologer.price),
        bio: newAstrologer.specialties.filter(s => s.trim() !== '').join(', ') || '',
        image_url: newAstrologer.image || null
      };

      const response = await astrologersAPI.create(astrologerData);
      
      if (response && response.astrologer) {
        await loadAstrologers(); // Reload from database
        setNewAstrologer({ 
          name: '', 
          expertise: '', 
          rating: 0, 
          price: 0, 
          image: '',
          experience: '',
          email: '',
          specialties: [],
          available: true
        });
        setSuccess('Astrologer added successfully!');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      console.error('Failed to add astrologer:', error);
      setError(error.message || 'Failed to add astrologer');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    setLoading(true);
    try {
      const astrologerData = {
        name: newAstrologer.name,
        expertise: newAstrologer.expertise,
        experience_years: parseInt(newAstrologer.experience) || 0,
        hourly_rate: parseFloat(newAstrologer.price),
        bio: newAstrologer.specialties.filter(s => s.trim() !== '').join(', ') || '',
        image_url: newAstrologer.image || null,
        is_available: newAstrologer.available ? 1 : 0
      };

      const response = await astrologersAPI.update(id, astrologerData);
      
      if (response && response.astrologer) {
        await loadAstrologers(); // Reload from database
        setEditing(null);
        setNewAstrologer({ 
          name: '', 
          expertise: '', 
          rating: 0, 
          price: 0, 
          image: '',
          experience: '',
          email: '',
          specialties: [],
          available: true
        });
        setSuccess('Astrologer updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      console.error('Failed to update astrologer:', error);
      setError(error.message || 'Failed to update astrologer');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this astrologer?')) return;

    setLoading(true);
    try {
      await astrologersAPI.delete(id);
      await loadAstrologers(); // Reload from database
      setSuccess('Astrologer deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Failed to delete astrologer:', error);
      setError(error.message || 'Failed to delete astrologer');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (astrologer) => {
    setEditing(astrologer.id);
    setNewAstrologer({
      name: astrologer.name,
      email: astrologer.email || '',
      expertise: astrologer.expertise,
      rating: astrologer.rating,
      price: astrologer.hourly_rate,
      image: astrologer.image_url || '',
      experience: astrologer.experience_years || 0,
      specialties: astrologer.bio ? astrologer.bio.split(', ').filter(s => s.trim()) : [],
      available: astrologer.is_available === 1
    });
  };

  const handleCancel = () => {
    setEditing(null);
    setNewAstrologer({ 
      name: '', 
      expertise: '', 
      rating: 0, 
      price: 0, 
      image: '',
      experience: '',
      email: '',
      specialties: [],
      available: true
    });
  };

  const addSpecialty = () => {
    setNewAstrologer({
      ...newAstrologer,
      specialties: [...newAstrologer.specialties, '']
    });
  };

  const updateSpecialty = (index, value) => {
    const updatedSpecialties = [...newAstrologer.specialties];
    updatedSpecialties[index] = value;
    setNewAstrologer({
      ...newAstrologer,
      specialties: updatedSpecialties
    });
  };

  const removeSpecialty = (index) => {
    const updatedSpecialties = newAstrologer.specialties.filter((_, i) => i !== index);
    setNewAstrologer({
      ...newAstrologer,
      specialties: updatedSpecialties
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header with Back Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div className="mb-4 sm:mb-0">
              <BackButton 
                to="/"
                text="Back to Home"
                variant="minimal"
                className="mb-4 sm:mb-0"
              />
            </div>
            <div className="text-center sm:text-right">
              <div className="flex items-center justify-center sm:justify-end gap-3 mb-2">
                <div className="text-4xl">⚙️</div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gradient">
                  Admin Dashboard
                </h1>
              </div>
              <p className="text-gray-400">
                Manage astrologers and platform settings
              </p>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <div className="card p-4 mb-6 border-red-500/50 bg-red-500/10">
              <div className="flex items-center gap-3">
                <div className="text-2xl">⚠️</div>
                <div className="text-red-300 font-semibold">{error}</div>
              </div>
            </div>
          )}

          {success && (
            <div className="card p-4 mb-6 border-green-500/50 bg-green-500/10">
              <div className="flex items-center gap-3">
                <div className="text-2xl">✅</div>
                <div className="text-green-300 font-semibold">{success}</div>
              </div>
            </div>
          )}

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">👥</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {astrologers.length}
              </div>
              <div className="text-gray-300 text-sm">Total Astrologers</div>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">✅</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {astrologers.filter(a => a.is_available === 1).length}
              </div>
              <div className="text-gray-300 text-sm">Available</div>
            </div>

            <div className="card p-6 text-center">
              <div className="text-4xl mb-3">⭐</div>
              <div className="text-2xl font-bold text-gradient mb-2">
                {astrologers.length > 0 ? (astrologers.reduce((sum, a) => sum + a.rating, 0) / astrologers.length).toFixed(1) : '0.0'}
              </div>
              <div className="text-gray-300 text-sm">Average Rating</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add/Edit Form */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">{editing ? '✏️' : '➕'}</div>
                <h2 className="text-2xl font-bold text-gradient">
                  {editing ? 'Edit Astrologer' : 'Add New Astrologer'}
                </h2>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newAstrologer.name}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, name: e.target.value })}
                    className="form-input"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={newAstrologer.email}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, email: e.target.value })}
                    className="form-input"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Expertise (e.g., Vedic Astrology)"
                  value={newAstrologer.expertise}
                  onChange={(e) => setNewAstrologer({ ...newAstrologer, expertise: e.target.value })}
                  className="form-input"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="number"
                    placeholder="Rating (1-5)"
                    min="1"
                    max="5"
                    step="0.1"
                    value={newAstrologer.rating}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, rating: parseFloat(e.target.value) })}
                    className="form-input"
                  />
                  <input
                    type="number"
                    placeholder="Price per hour"
                    min="0"
                    value={newAstrologer.price}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, price: parseInt(e.target.value) })}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Experience (e.g., 15 years)"
                    value={newAstrologer.experience}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, experience: e.target.value })}
                    className="form-input"
                  />
                </div>

                <input
                  type="url"
                  placeholder="Profile Image URL"
                  value={newAstrologer.image}
                  onChange={(e) => setNewAstrologer({ ...newAstrologer, image: e.target.value })}
                  className="form-input"
                />

                {/* Specialties */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-300 font-medium">Specialties</label>
                    <button
                      type="button"
                      onClick={addSpecialty}
                      className="btn btn-secondary text-sm py-1 px-3"
                    >
                      <FaPlus className="mr-1" /> Add
                    </button>
                  </div>
                  {newAstrologer.specialties.map((specialty, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Specialty"
                        value={specialty}
                        onChange={(e) => updateSpecialty(index, e.target.value)}
                        className="form-input flex-1"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecialty(index)}
                        className="glass-dark border border-red-500/30 text-red-300 hover:text-red-200 px-3 py-2 rounded-xl"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Available Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="available"
                    checked={newAstrologer.available}
                    onChange={(e) => setNewAstrologer({ ...newAstrologer, available: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <label htmlFor="available" className="text-gray-300">Available for bookings</label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  {editing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleUpdate(editing)}
                        disabled={loading}
                        className="btn btn-primary flex-1"
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Updating...
                          </>
                        ) : (
                          <>
                            <FaSave className="mr-2" />
                            Update Astrologer
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="btn btn-secondary"
                      >
                        <FaTimes className="mr-2" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCreate}
                      disabled={loading}
                      className="btn btn-primary w-full"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Adding...
                        </>
                      ) : (
                        <>
                          <FaPlus className="mr-2" />
                          Add Astrologer
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Astrologers List */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">👥</div>
                <h2 className="text-2xl font-bold text-gradient">Manage Astrologers</h2>
              </div>

              {astrologers.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🔮</div>
                  <h3 className="text-xl font-bold text-gradient mb-2">No astrologers yet</h3>
                  <p className="text-gray-400">Add your first astrologer to get started</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {astrologers.map((astrologer) => (
                    <div key={astrologer.id} className="glass-dark p-4 rounded-xl border border-accent-400/20">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-400/20 to-primary-400/20 flex items-center justify-center">
                            <div className="text-xl">🔮</div>
                          </div>
                          <div>
                            <h3 className="text-white font-bold">{astrologer.name}</h3>
                            <p className="text-accent-400 text-sm">{astrologer.expertise}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            astrologer.is_available === 1
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                            {astrologer.is_available === 1 ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-3 text-sm text-gray-400">
                        <div>⭐ {astrologer.rating}/5</div>
                        <div>💰 ${astrologer.hourly_rate}/hour</div>
                        <div>⏰ {astrologer.experience_years} years</div>
                        <div>🎯 {astrologer.total_sessions} sessions</div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(astrologer)}
                          className="btn btn-secondary text-sm py-1 px-3 flex-1"
                        >
                          <FaEdit className="mr-1" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(astrologer.id)}
                          className="glass-dark border border-red-500/30 text-red-300 hover:text-red-200 text-sm py-1 px-3 rounded-xl"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Admin;