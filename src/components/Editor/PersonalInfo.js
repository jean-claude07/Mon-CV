// src/components/Editor/PersonalInfo.js
import { useContext, useRef, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const PersonalInfo = () => {
  const { formData, setFormData } = useContext(AppContext);
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(formData.personalInfo.photo || null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const photoUrl = reader.result;
        setPreviewUrl(photoUrl);
        setFormData((prev) => ({
          ...prev,
          personalInfo: { ...prev.personalInfo, photo: photoUrl },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const removePhoto = () => {
    setPreviewUrl(null);
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, photo: null },
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value },
    }));
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Informations Personnelles</h3>
        <div className="flex flex-col items-center mb-6">
          <div className="relative group">
            <div
              className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden cursor-pointer border-2 border-gray-300 dark:border-gray-600"
              onClick={triggerFileInput}
            >
              {previewUrl ? (
                <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </div>

            {previewUrl && (
              <button
                onClick={removePhoto}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Supprimer la photo"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={triggerFileInput}
            className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            {previewUrl ? 'Changer la photo' : 'Ajouter une photo'}
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoChange}
            accept="image/*"
            className="hidden"
          />
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" value={formData.personalInfo.name} onChange={handleChange} placeholder="Nom complet" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
        <input name="title" value={formData.personalInfo.title} onChange={handleChange} placeholder="Titre (ex: Développeur Web)" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
        <input name="email" type="email" value={formData.personalInfo.email} onChange={handleChange} placeholder="Email" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
        <input name="phone" value={formData.personalInfo.phone} onChange={handleChange} placeholder="Téléphone" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
        <input name="location" value={formData.personalInfo.location} onChange={handleChange} placeholder="Localisation" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
        <input name="linkedin" value={formData.personalInfo.linkedin} onChange={handleChange} placeholder="URL Profil LinkedIn" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none" />
      </div>
    </div>
  );
};

export default PersonalInfo;