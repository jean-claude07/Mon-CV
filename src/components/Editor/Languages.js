import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const Languages = () => {
    const { formData, setFormData } = useContext(AppContext);
    // État pour gérer la nouvelle langue et son niveau
    const [newLanguage, setNewLanguage] = useState({
        name: '',
        level: 'Intermédiaire', // Niveau par défaut
    });

    console.log('Form Data:', formData); // Pour vérifier la structure des données du formulaire

    // Gérer le changement des champs de la nouvelle langue
    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewLanguage((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    //console.log(formData.languages); // Pour vérifier la structure des langues dans formData

    // Ajouter une nouvelle langue au tableau
    const handleAddLanguage = () => {
        if (newLanguage.name.trim() !== '') {
            // Vérifier si la langue n'existe pas déjà (insensible à la casse et au niveau)
            const isDuplicate = formData.languages.some(
                (lang) => lang.name.toLowerCase() === newLanguage.name.trim().toLowerCase()
            );

            if (!isDuplicate) {
                setFormData((prev) => ({
                    ...prev,
                    languages: [...prev.languages, newLanguage],
                }));
                setNewLanguage({ name: '', level: 'Intermédiaire' }); // Réinitialiser après ajout
            } else {
                alert('Cette langue existe déjà dans votre liste.');
            }
        }
    };

    // Supprimer une langue existante
    const handleRemoveLanguage = (langToRemove) => {
        setFormData((prev) => ({
            ...prev,
            languages: prev.languages.filter(
                (lang) => lang.name !== langToRemove.name || lang.level !== langToRemove.level
            ),
        }));
    };

    return (
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Langues</h3>

            {/* Input pour ajouter de nouvelles langues */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center mb-4 space-y-2 sm:space-y-0 sm:space-x-2">
                <input
                    type="text"
                    name="name"
                    value={newLanguage.name}
                    onChange={handleChange}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddLanguage();
                        }
                    }}
                    placeholder="Ajouter une langue (ex: Espagnol)"
                    className="w-full flex-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
                />
                <select
                    name="level"
                    value={newLanguage.level}
                    onChange={handleChange}
                    className="w-full flex-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
                >
                    <option value="Natif">Natif</option>
                    <option value="Courant">Courant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Débutant">Débutant</option>
                </select>
                <button
                    onClick={handleAddLanguage}
                    className="w-auto sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Ajouter
                </button>
            </div>

            {/* Afficher les langues actuelles comme des tags/badges */}
            <div className="flex flex-wrap gap-2">
                {formData && formData.languages.length > 0 ? (
                    formData.languages.map((lang, index) => (
                        <div
                            key={index} // Utilisez l'index si pas d'ID unique pour les langues
                            className="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full"
                        >
                            <span>{lang.name} ({lang.level})</span>
                            <button
                                onClick={() => handleRemoveLanguage(lang)}
                                className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none"
                                aria-label={`Supprimer la langue ${lang.name}`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune langue ajoutée pour le moment.</p>
                )}
            </div>
        </div>
    );
};

export default Languages;