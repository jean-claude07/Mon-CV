import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const Experience = () => {
  const { formData, setFormData } = useContext(AppContext);
  // State pour gérer une nouvelle expérience ou l'édition d'une existante
  const [currentExperience, setCurrentExperience] = useState({
    id: null, // Utilisé pour identifier l'expérience en cours d'édition
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false, // Pour marquer un poste actuel
    description: '',
  });

  console.log('Form Data:', formData); // Debugging line to check formData structure

  // Gérer le changement des champs de l'expérience en cours d'édition/ajout
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrentExperience((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Replaced with the correct access below if you want to keep it:
  // console.log('Current Experiences:', formData.experiences); // Use plural here
  
  // Ajouter une nouvelle expérience ou mettre à jour une existante
  const handleSaveExperience = () => {
    if (!currentExperience.title || !currentExperience.company || !currentExperience.startDate) {
      alert('Veuillez remplir au moins le titre, l\'entreprise et la date de début.');
      return;
    }

    console.log('Current Experience:', currentExperience);


    if (currentExperience.id === null) {
      // Nouvelle expérience : assigner un ID unique
      const newId = Date.now(); // A simple timestamp as unique ID
      setFormData((prev) => ({
        ...prev,
        // *** IMPORTANT CHANGE HERE ***
        experience: [...prev.experience, { ...currentExperience, id: newId }], // Use 'experiences' (plural)
      }));
    } else {
      // Mettre à jour une expérience existante
      setFormData((prev) => ({
        ...prev,
        // *** IMPORTANT CHANGE HERE ***
        experience: prev.experience.map((exp) =>
          exp.id === currentExperience.id ? currentExperience : exp
        ), // Use 'experiences' (plural)
      }));
    }

    // Réinitialiser le formulaire après sauvegarde
    setCurrentExperience({
      id: null,
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    });
  };

  // Charger une expérience dans le formulaire pour édition
  const handleEditExperience = (experience) => {
    setCurrentExperience({ ...experience }); // Copy the experience for editing
  };

  // Supprimer une expérience
  const handleDeleteExperience = (id) => {
    setFormData((prev) => ({
      ...prev,
      // *** IMPORTANT CHANGE HERE ***
      experiences: prev.experiences.filter((exp) => exp.id !== id), // Use 'experiences' (plural)
    }));
    // Si l'expérience supprimée était en cours d'édition, réinitialiser le formulaire
    if (currentExperience.id === id) {
      setCurrentExperience({
        id: null,
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        description: '',
      });
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Expérience Professionnelle</h3>

      {/* Formulaire d'ajout/édition d'expérience */}
      <div className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-md">
        <h4 className="font-medium mb-3">
          {currentExperience.id ? 'Modifier l\'expérience' : 'Ajouter une nouvelle expérience'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            name="title"
            value={currentExperience.title}
            onChange={handleChange}
            placeholder="Titre du poste (ex: Développeur Senior)"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <input
            name="company"
            value={currentExperience.company}
            onChange={handleChange}
            placeholder="Nom de l'entreprise"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <input
            name="location"
            value={currentExperience.location}
            onChange={handleChange}
            placeholder="Lieu (ex: Antananarivo, Madagascar)"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <div className="flex space-x-2">
            <input
              type="month"
              name="startDate"
              value={currentExperience.startDate}
              onChange={handleChange}
              placeholder="Date de début"
              className="w-1/2 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
            />
            {!currentExperience.isCurrent && (
              <input
                type="month"
                name="endDate"
                value={currentExperience.endDate}
                onChange={handleChange}
                placeholder="Date de fin"
                className="w-1/2 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
              />
            )}
          </div>
        </div>
        <div className="mb-4">
          <label className="inline-flex items-center text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              name="isCurrent"
              checked={currentExperience.isCurrent}
              onChange={handleChange}
              className="form-checkbox h-5 w-5 text-blue-600 rounded"
            />
            <span className="ml-2 text-sm">Poste actuel</span>
          </label>
        </div>
        <textarea
          name="description"
          value={currentExperience.description}
          onChange={handleChange}
          placeholder="Décrivez vos responsabilités et réalisations clés (utilisez des points ou des tirets pour une meilleure lisibilité)."
          rows="4"
          className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none resize-y"
        ></textarea>
        <button
          onClick={handleSaveExperience}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {currentExperience.id ? 'Mettre à jour l\'expérience' : 'Ajouter l\'expérience'}
        </button>
        {currentExperience.id && (
          <button
            onClick={() => setCurrentExperience({
                id: null, title: '', company: '', location: '', startDate: '', endDate: '', isCurrent: false, description: ''
            })}
            className="mt-4 ml-2 px-5 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Annuler
          </button>
        )}
      </div>

      {/* Liste des expériences ajoutées */}
      {/* *** IMPORTANT CHANGE HERE *** */}
      {formData.experience.length > 0 ? ( // Use 'experiences' (plural)
        <div className="space-y-4">
          <h4 className="font-medium mb-2">Vos expériences :</h4>
          {formData.experience.map((exp) => ( // Use 'experiences' (plural)
            <div key={exp.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-md shadow-sm border border-gray-200 dark:border-gray-600">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-gray-900 dark:text-gray-100">{exp.title}</p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{exp.company} - {exp.location}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    {exp.startDate} - {exp.isCurrent ? 'Présent' : exp.endDate}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditExperience(exp)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none"
                    aria-label="Modifier l'expérience"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                  </button>
                  <button
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 focus:outline-none"
                    aria-label="Supprimer l'expérience"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
              </div>
              {exp.description && (
                <div className="prose dark:prose-invert text-gray-800 dark:text-gray-200 text-sm">
                  <p>{exp.description.split('\n').map((item, key) => {
                    return <span key={key}>{item}<br/></span>
                  })}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune expérience ajoutée pour le moment.</p>
      )}
    </div>
  );
};

export default Experience;