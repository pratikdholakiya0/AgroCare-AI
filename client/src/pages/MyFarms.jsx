import React, { useState } from 'react';
import { useLanguage } from '../store/language';

// Helper function to generate a unique ID
const generateUniqueId = () => Math.max(0, ...farms.map(f => f.id)) + 1;

const MyFarms = () => {
  const { T } = useLanguage();
  // 1. Remove mock farm data - Initialize farms state as an empty array
  const [farms, setFarms] = useState([]);
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [farmToDelete, setFarmToDelete] = useState(null);
  
  // State for the Add Farm Form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFarmData, setNewFarmData] = useState({
    name: '',
    location: '',
    currentCrop: '',
    area: '',
    status: 'Active', // Default status
    plantingDate: '',
    expectedHarvest: '',
    soilType: 'Loamy', // Default soilType
    irrigationType: 'Drip' // Default irrigationType
  });

  // Handler for all form input changes
  const handleNewFarmChange = (e) => {
    const { name, value } = e.target;
    setNewFarmData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // 2. Implement handleAddFarm/handleSubmitNewFarm functionality
  const handleAddFarm = () => {
    setShowAddForm(true); // Show the add farm form
  };
  
  const handleCancelAdd = () => {
    setShowAddForm(false);
    // Optionally reset form data
    setNewFarmData({
      name: '',
      location: '',
      currentCrop: '',
      area: '',
      status: 'Active',
      plantingDate: '',
      expectedHarvest: '',
      soilType: 'Loamy',
      irrigationType: 'Drip'
    });
  };

  const handleSubmitNewFarm = (e) => {
    e.preventDefault();
    
    // Simple validation (can be expanded)
    if (!newFarmData.name || !newFarmData.currentCrop || !newFarmData.area || !newFarmData.location) {
      alert("Please fill out all required fields.");
      return;
    }

    const newFarm = {
      ...newFarmData,
      id: Math.max(0, ...farms.map(f => f.id)) + 1, // Generate a simple unique ID
      area: `${parseFloat(newFarmData.area).toFixed(1)} Hectares` // Format area
    };

    setFarms(prevFarms => [...prevFarms, newFarm]);
    handleCancelAdd(); // Close form and reset data
  };

  const handleEditFarm = (farmId) => {
    console.log(`Edit farm ${farmId}`);
    // This would typically open an edit modal or navigate to an edit page
  };

  // Delete handlers are already functional
  const handleDeleteClick = (farm) => {
    setFarmToDelete(farm);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    if (farmToDelete) {
      setFarms(farms.filter(farm => farm.id !== farmToDelete.id));
      setShowDeleteModal(false);
      setFarmToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setFarmToDelete(null);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800';
      case 'harvesting':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCropIcon = (crop) => {
    switch (crop.toLowerCase()) {
      case 'wheat':
        return '🌾';
      case 'sugarcane':
        return '🎋';
      case 'cotton':
        return '🌸';
      case 'rice':
        return '🍚';
      case 'corn':
        return '🌽';
      default:
        return '🌱';
    }
  };

  return (
    <div className="p-6 font-sans bg-gray-50">
      <style>{`
        /* Existing styles */
        .stat-card {
            background-color: white;
            padding: 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
        }
        .farm-card {
            background-color: white;
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
            transition: box-shadow 0.3s;
        }
        .farm-card:hover {
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        }
        /* New style for form card */
        .add-form-card {
            background-color: white;
            padding: 2rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
            margin-bottom: 2rem;
        }
      `}</style>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">
              {T.myFarms.pageTitle}
            </h1>
            <p className="text-gray-600">
              {T.myFarms.pageSubtitle}
            </p>
          </div>
        </div>

        {/* Add New Farm Button */}
        <div className="flex justify-end mb-8">
          <button
            onClick={handleAddFarm}
            className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            <span>{T.myFarms.addNewFarm}</span>
          </button>
        </div>

        {/* Add Farm Form/Modal Content */}
        {showAddForm && (
          <div className="add-form-card">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">{T.myFarms.addNewFarm}</h2>
            <form onSubmit={handleSubmitNewFarm} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Farm Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">{T.myFarms.name}*</label>
                <input type="text" id="name" name="name" value={newFarmData.name} onChange={handleNewFarmChange} required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Location */}
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">{T.myFarms.location}*</label>
                <input type="text" id="location" name="location" value={newFarmData.location} onChange={handleNewFarmChange} required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Current Crop */}
              <div>
                <label htmlFor="currentCrop" className="block text-sm font-medium text-gray-700">{T.myFarms.currentCrop}*</label>
                <input type="text" id="currentCrop" name="currentCrop" value={newFarmData.currentCrop} onChange={handleNewFarmChange} required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="e.g., Wheat, Corn, Rice"
                />
              </div>

              {/* Area (in Hectares) */}
              <div>
                <label htmlFor="area" className="block text-sm font-medium text-gray-700">{T.common.area} (Hectares)*</label>
                <input type="number" id="area" name="area" value={newFarmData.area} onChange={handleNewFarmChange} required min="0.1" step="0.1"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Planting Date */}
              <div>
                <label htmlFor="plantingDate" className="block text-sm font-medium text-gray-700">{T.myFarms.planted}</label>
                <input type="month" id="plantingDate" name="plantingDate" value={newFarmData.plantingDate} onChange={handleNewFarmChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Expected Harvest */}
              <div>
                <label htmlFor="expectedHarvest" className="block text-sm font-medium text-gray-700">{T.myFarms.harvest}</label>
                <input type="month" id="expectedHarvest" name="expectedHarvest" value={newFarmData.expectedHarvest} onChange={handleNewFarmChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              {/* Soil Type */}
              <div>
                <label htmlFor="soilType" className="block text-sm font-medium text-gray-700">{T.myFarms.soilType}</label>
                <select id="soilType" name="soilType" value={newFarmData.soilType} onChange={handleNewFarmChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option>Loamy</option>
                  <option>Clay</option>
                  <option>Sandy</option>
                  <option>Silt</option>
                </select>
              </div>

              {/* Irrigation Type */}
              <div>
                <label htmlFor="irrigationType" className="block text-sm font-medium text-gray-700">{T.common.irrigation}</label>
                <select id="irrigationType" name="irrigationType" value={newFarmData.irrigationType} onChange={handleNewFarmChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option>Drip</option>
                  <option>Sprinkler</option>
                  <option>Flood</option>
                  <option>Rainfed</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
                <button type="button" onClick={handleCancelAdd}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                >
                  {T.common.cancel}
                </button>
                <button type="submit"
                  className="bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                >
                  {T.common.save} Farm
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Statistics Cards - Note: These now rely on the 'farms' state */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="stat-card">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full"><svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0h4M7.5 8h9M7.5 12h9m-9 4h9" /></svg></div>
                <div className="ml-4"><p className="text-sm text-gray-600">{T.myFarms.totalFarms}</p><p className="text-2xl font-bold text-gray-900">{farms.length}</p></div>
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full"><svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg></div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">{T.myFarms.totalArea}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {farms.reduce((total, farm) => total + parseFloat(farm.area.split(' ')[0]), 0).toFixed(1)} Ha
                  </p>
                </div>
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-full"><svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg></div>
                <div className="ml-4"><p className="text-sm text-gray-600">{T.myFarms.activeFarms}</p><p className="text-2xl font-bold text-gray-900">{farms.filter(f => f.status === 'Active').length}</p></div>
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-full"><svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" /></svg></div>
                <div className="ml-4"><p className="text-sm text-gray-600">{T.myFarms.cropTypes}</p><p className="text-2xl font-bold text-gray-900">{new Set(farms.map(f => f.currentCrop)).size}</p></div>
              </div>
            </div>
        </div>
        
        {/* Farm Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.map((farm) => (
            <div key={farm.id} className="farm-card overflow-hidden">
              <div className="bg-green-700 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getCropIcon(farm.currentCrop)}</span>
                    <div>
                      <h3 className="text-lg font-semibold">{farm.name}</h3>
                      <p className="text-green-100 text-sm">{farm.location}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(farm.status)}`}>{farm.status}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-sm text-gray-600">{T.myFarms.currentCrop}:</span><span className="font-semibold text-gray-800">{farm.currentCrop}</span></div>
                    <div className="flex justify-between"><span className="text-sm text-gray-600">{T.common.area}:</span><span className="font-semibold text-gray-800">{farm.area}</span></div>
                    <div className="flex justify-between"><span className="text-sm text-gray-600">{T.myFarms.soilType}:</span><span className="font-semibold text-gray-800">{farm.soilType}</span></div>
                    <div className="flex justify-between"><span className="text-sm text-gray-600">{T.common.irrigation}:</span><span className="font-semibold text-gray-800">{farm.irrigationType}</span></div>
                    <div className="pt-3 mt-2 border-t border-gray-200">
                        <p className="text-sm text-gray-500">{T.myFarms.planted}: {farm.plantingDate || 'N/A'}</p>
                        <p className="text-sm text-gray-500">{T.myFarms.harvest}: {farm.expectedHarvest || 'N/A'}</p>
                    </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex space-x-3">
                  <button onClick={() => handleEditFarm(farm.id)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg">{T.common.edit}</button>
                  {/* 3. Wire up Delete Button */}
                  <button onClick={() => handleDeleteClick(farm)} className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-lg">{T.common.delete}</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {farms.length === 0 && !showAddForm && (
          <div className="text-center py-16 bg-white rounded-lg shadow-md mt-6">
            <div className="bg-gray-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center"><svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0h4M7.5 8h9M7.5 12h9m-9 4h9" /></svg></div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">{T.myFarms.noFarmsTitle}</h3>
            <p className="text-gray-600 mb-6">{T.myFarms.noFarmsSubtitle}</p>
            <button onClick={handleAddFarm} className="bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-6 rounded-lg">{T.addFirstFarm}</button>
          </div>
        )}

        {/* Delete Confirmation Modal - Already functional */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{T.myFarms.confirmDeletionTitle}</h3>
              <p className="text-gray-600 mb-6">{T.confirmDeletionText(farmToDelete?.name)}</p>
              <div className="flex space-x-3">
                <button onClick={handleDeleteCancel} className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300">{T.common.cancel}</button>
                <button onClick={handleDeleteConfirm} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg">{T.common.delete}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFarms;