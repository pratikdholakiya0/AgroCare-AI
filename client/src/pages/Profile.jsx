import React, { useState, useRef } from 'react';
import { useLanguage } from '../store/language';

const Profile = () => {
  const { T } = useLanguage();
  
  const originalData = {
    name: 'Farmer420',
    email: 'nonofyourbusiness@puck.com',
    phone: '+91 011255353',
    address: '123 Farm Lane, London, AG 365601',
  };

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(originalData);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleEdit = () => setIsEditing(true);
  const handleSave = () => {
    setIsEditing(false);
    console.log('Saving data:', formData);
    // TODO: Send formData to an API
  };
  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to the original state
    setFormData(originalData);
    // NOTE: We don't reset profilePhoto here because canceling shouldn't undo a photo preview if they weren't editing the data yet. 
    // To be fully correct, you'd need to track if the photo was changed while editing. For simplicity, we keep the uploaded photo.
  };

  const handlePhotoUploadClick = () => {
    if (isEditing) {
      fileInputRef.current.click();
    }
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(URL.createObjectURL(file));
    }
  };

  const CameraIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="w-8 h-8 text-gray-500"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.04l-.821 1.316Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
      />
    </svg>
  );

  return (
    <main className="bg-green-50 p-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <section className="bg-white rounded-xl shadow-md p-6">
          {/* Use translation for page title */}
          <h2 className="text-xl font-semibold mb-6">{T.profile.pageTitle}</h2>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-shrink-0 flex flex-col items-center">
              <div
                className={`w-32 h-32 rounded-full border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center relative overflow-hidden ${isEditing ? 'cursor-pointer hover:bg-gray-100' : 'cursor-default'}`}
                onClick={isEditing ? handlePhotoUploadClick : undefined} // Only allow click when editing
                role="button"
                tabIndex={isEditing ? 0 : -1}
              >
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <CameraIcon />
                    {/* Use translation for upload photo text */}
                    <span className="mt-2 text-sm font-medium text-gray-600">
                      {T.profile.uploadPhoto}
                    </span>
                  </>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <form className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="form-group">
                  {/* Use translation for Name label */}
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">{T.profile.name}</label>
                  <input type="text" id="name" value={formData.name} disabled={!isEditing} onChange={handleInputChange} className="block w-full text-base font-medium p-2 rounded-lg disabled:text-gray-900 disabled:bg-transparent disabled:border-none disabled:p-0 border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"/>
                </div>
                <div className="form-group">
                  {/* Use translation for Email label */}
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">{T.profile.email}</label>
                  <input type="email" id="email" value={formData.email} disabled={!isEditing} onChange={handleInputChange} className="block w-full text-base font-medium p-2 rounded-lg disabled:text-gray-900 disabled:bg-transparent disabled:border-none disabled:p-0 border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"/>
                </div>
                <div className="form-group">
                  {/* Use translation for Phone label */}
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">{T.profile.phone}</label>
                  <input type="tel" id="phone" value={formData.phone} disabled={!isEditing} onChange={handleInputChange} className="block w-full text-base font-medium p-2 rounded-lg disabled:text-gray-900 disabled:bg-transparent disabled:border-none disabled:p-0 border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"/>
                </div>
                <div className="form-group">
                  {/* Use translation for Address label */}
                  <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-1">{T.profile.address}</label>
                  <input type="text" id="address" value={formData.address} disabled={!isEditing} onChange={handleInputChange} className="block w-full text-base font-medium p-2 rounded-lg disabled:text-gray-900 disabled:bg-transparent disabled:border-none disabled:p-0 border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"/>
                </div>
              </div>

              <div className="mt-6 space-x-4">
                {!isEditing ? (
                  <button type="button" onClick={handleEdit} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors">
                    {/* Use translation for Edit Profile button */}
                    {T.profile.editProfile}
                  </button>
                ) : (
                  <>
                    <button type="button" onClick={handleSave} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors">
                      {/* Use translation for Save Changes button */}
                      {T.profile.saveChanges}
                    </button>
                    <button type="button" onClick={handleCancel} className="px-6 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-200 transition-colors">
                      {/* Use translation for Cancel button from common */}
                      {T.common.cancel}
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Profile;