import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const Education = () => {
  const { formData, setFormData } = useContext(AppContext);
  // État pour gérer une nouvelle formation ou l'édition d'une existante
  const [currentEducation, setCurrentEducation] = useState({
    id: null, // Utilisé pour identifier la formation en cours d'édition
    institution: '',
    degree: '',
    fieldOfStudy: '', // Ajout d'un champ pour la spécialisation
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false, // Pour marquer une formation en cours
    description: '', // Description des cours, projets ou distinctions
  });

  // Gérer le changement des champs de la formation en cours d'édition/ajout
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrentEducation((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Ajouter une nouvelle formation ou mettre à jour une existante
  const handleSaveEducation = () => {
    if (!currentEducation.institution || !currentEducation.degree || !currentEducation.startDate) {
      alert('Veuillez remplir au moins l\'institution, le diplôme et la date de début.');
      return;
    }

    if (currentEducation.id === null) {
      // Nouvelle formation : assigner un ID unique
      let newId;
      if (formData.education.length > 0) {
        // Trouver l'ID le plus élevé parmi les formations existantes
        const maxId = Math.max(...formData.education.map(edu => edu.id));
        newId = maxId + 1;
      } else {
        // Si c'est la première formation, utiliser Date.now()
        newId = Date.now();
      }

      setFormData((prev) => ({
        ...prev,
        education: [...prev.education, { ...currentEducation, id: newId }],
      }));
    } else {
      // Mettre à jour une formation existante
      setFormData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === currentEducation.id ? currentEducation : edu
        ),
      }));
    }

    // Réinitialiser le formulaire après sauvegarde
    setCurrentEducation({
      id: null,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    });
  };

  // Charger une formation dans le formulaire pour édition
  const handleEditEducation = (education) => {
    setCurrentEducation({ ...education }); // Copier la formation pour l'édition
  };

  // Supprimer une formation
  const handleDeleteEducation = (id) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
    // Si la formation supprimée était en cours d'édition, réinitialiser le formulaire
    if (currentEducation.id === id) {
      setCurrentEducation({
        id: null,
        institution: '',
        degree: '',
        fieldOfStudy: '',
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
      <h3 className="text-lg font-semibold mb-4">Formation</h3>

      {/* Formulaire d'ajout/édition de formation */}
      <div className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-md">
        <h4 className="font-medium mb-3">
          {currentEducation.id ? 'Modifier la formation' : 'Ajouter une nouvelle formation'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            name="institution"
            value={currentEducation.institution}
            onChange={handleChange}
            placeholder="Nom de l'institution"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <input
            name="degree"
            value={currentEducation.degree}
            onChange={handleChange}
            placeholder="Diplôme (ex: Licence, Master, BUT)"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <input
            name="fieldOfStudy"
            value={currentEducation.fieldOfStudy}
            onChange={handleChange}
            placeholder="Domaine d'études (ex: Informatique, Marketing)"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <input
            name="location"
            value={currentEducation.location}
            onChange={handleChange}
            placeholder="Lieu de la formation"
            className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
          />
          <div className="flex space-x-2">
            <input
              type="month"
              name="startDate"
              value={currentEducation.startDate}
              onChange={handleChange}
              placeholder="Date de début"
              className="w-1/2 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
            />
            {!currentEducation.isCurrent && (
              <input
                type="month"
                name="endDate"
                value={currentEducation.endDate}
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
              checked={currentEducation.isCurrent}
              onChange={handleChange}
              className="form-checkbox h-5 w-5 text-blue-600 rounded"
            />
            <span className="ml-2 text-sm">Formation en cours</span>
          </label>
        </div>
        <textarea
          name="description"
          value={currentEducation.description}
          onChange={handleChange}
          placeholder="Décrivez les cours pertinents, projets significatifs, mentions ou distinctions."
          rows="4"
          className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none resize-y"
        ></textarea>
        <button
          onClick={handleSaveEducation}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {currentEducation.id ? 'Mettre à jour la formation' : 'Ajouter la formation'}
        </button>
        {currentEducation.id && (
          <button
            onClick={() => setCurrentEducation({
                id: null, institution: '', degree: '', fieldOfStudy: '', location: '', startDate: '', endDate: '', isCurrent: false, description: ''
            })}
            className="mt-4 ml-2 px-5 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Annuler
          </button>
        )}
      </div>

      {/* Liste des formations ajoutées */}
      {formData.education.length > 0 ? (
        <div className="space-y-4">
          <h4 className="font-medium mb-2">Vos formations :</h4>
          {formData.education.map((edu) => (
            <div key={edu.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-md shadow-sm border border-gray-200 dark:border-gray-600">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-gray-900 dark:text-gray-100">{edu.degree} {edu.fieldOfStudy ? `en ${edu.fieldOfStudy}` : ''}</p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{edu.institution} - {edu.location}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    {edu.startDate} - {edu.isCurrent ? 'Présent' : edu.endDate}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditEducation(edu)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none"
                    aria-label="Modifier la formation"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                  </button>
                  <button
                    onClick={() => handleDeleteEducation(edu.id)}
                    className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 focus:outline-none"
                    aria-label="Supprimer la formation"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
              </div>
              {edu.description && (
                <div className="prose dark:prose-invert text-gray-800 dark:text-gray-200 text-sm">
                  <p>{edu.description.split('\n').map((item, key) => {
                    return <span key={key}>{item}<br/></span>
                  })}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune formation ajoutée pour le moment.</p>
      )}
    </div>
  );
};

export default Education;