import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const Interests = () => {
  const { formData, setFormData } = useContext(AppContext);
  const [newInterest, setNewInterest] = useState(''); // État pour le nouveau centre d'intérêt

  // Gère le changement dans l'input du nouveau centre d'intérêt
  const handleChange = (e) => {
    setNewInterest(e.target.value);
  };

  console.log('Form Data:', formData.interests); // Pour vérifier la structure des données du formulaire

  // Ajoute un nouveau centre d'intérêt au tableau
  const handleAddInterest = () => {
    if (newInterest.trim() !== '') {
      // Vérifie si le centre d'intérêt n'existe pas déjà (insensible à la casse)
      const isDuplicate = formData.interests.some(
        (interest) => interest.toLowerCase() === newInterest.trim().toLowerCase()
      );

      if (!isDuplicate) {
        setFormData((prev) => ({
          ...prev,
          interests: [...prev.interests, newInterest.trim()],
        }));
        setNewInterest(''); // Réinitialise l'input après l'ajout
      } else {
        alert('Ce centre d\'intérêt existe déjà dans votre liste.');
      }
    }
  };

  // Supprime un centre d'intérêt existant
  const handleRemoveInterest = (interestToRemove) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((interest) => interest !== interestToRemove),
    }));
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Centres d'intérêt</h3>

      {/* Input pour ajouter de nouveaux centres d'intérêt */}
      <div className="flex items-center mb-4 space-x-2">
        <input
          type="text"
          value={newInterest}
          onChange={handleChange}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault(); // Empêche la soumission du formulaire
              handleAddInterest();
            }
          }}
          placeholder="Ajouter un centre d'intérêt (ex: Photographie, Randonnée)"
          className="flex-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleAddInterest}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Ajouter
        </button>
      </div>

      {/* Afficher les centres d'intérêt actuels comme des tags/badges */}
      <div className="flex flex-wrap gap-2">
        {formData.interests.length > 0 ? (
          formData.interests.map((interest, index) => (
            <div
              key={index}
              className="flex items-center bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 text-sm font-medium px-3 py-1 rounded-full"
            >
              <span>{interest}</span>
              <button
                onClick={() => handleRemoveInterest(interest)}
                className="ml-2 text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 focus:outline-none"
                aria-label={`Supprimer le centre d'intérêt ${interest}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-sm">Aucun centre d'intérêt ajouté pour le moment.</p>
        )}
      </div>
    </div>
  );
};

export default Interests;