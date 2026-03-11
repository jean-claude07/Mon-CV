import { useContext, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';

const Skills = () => {
  const { formData, setFormData } = useContext(AppContext);
  const [newSkill, setNewSkill] = useState(''); // State to hold the new skill input

  // Handler for adding a new skill to the array
  const handleAddSkill = () => {
    if (newSkill.trim() !== '' && !formData.skills.includes(newSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill(''); // Clear the input field after adding
    }
  };

  // Handler for removing an existing skill
  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  // Handler for input change in the new skill field
  const handleNewSkillChange = (e) => {
    setNewSkill(e.target.value);
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Compétences</h3>

      {/* Input for adding new skills */}
      <div className="flex items-center mb-4 space-x-2">
        <input
          type="text"
          value={newSkill}
          onChange={handleNewSkillChange}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault(); // Prevent form submission
              handleAddSkill();
            }
          }}
          placeholder="Ajouter une nouvelle compétence"
          className="flex-1 p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleAddSkill}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Ajouter
        </button>
      </div>

      {/* Display current skills as tags/badges */}
      <div className="flex flex-wrap gap-2">
        {formData.skills.length > 0 ? (
          formData.skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full"
            >
              <span>{skill}</span>
              <button
                onClick={() => handleRemoveSkill(skill)}
                className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 focus:outline-none"
                aria-label={`Supprimer la compétence ${skill}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune compétence ajoutée pour le moment.</p>
        )}
      </div>
    </div>
  );
};

export default Skills;