import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

// Ce modèle est conçu pour être visuellement fidèle lors de l'export PDF/DOCX
const ModernTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, languages, interests } = data;

  // Formatage des dates pour les expériences professionnelles
  const formatExperienceDate = (exp) => {
    const start = exp.startDate; // ex: "2022-01"
    const end = exp.endDate;     // ex: "2023-12" ou ""
    const isCurrent = exp.isCurrent;

    let startDateFormatted = '';
    let endDateFormatted = '';

    // Formater la date de début (ex: "Jan 2022")
    if (start) {
      const [year, month] = start.split('-');
      const date = new Date(year, month - 1); // month - 1 car les mois JS sont de 0 à 11
      startDateFormatted = date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    }
    console.log(languages);

    // Formater la date de fin
    if (isCurrent) {
      endDateFormatted = 'Présent';
    } else if (end) {
      const [year, month] = end.split('-');
      const date = new Date(year, month - 1);
      endDateFormatted = date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    }

    if (startDateFormatted && endDateFormatted) {
      return `${startDateFormatted} - ${endDateFormatted}`;
    } else if (startDateFormatted) {
      return startDateFormatted; // Au cas où seule la date de début est présente
    }
    return ''; // Si aucune date n'est présente
  };

  // Formatage des dates pour les formations
  const formatEducationDate = (edu) => {
    const start = edu.startDate;
    const end = edu.endDate;
    const isCurrent = edu.isCurrent;

    let startDateFormatted = '';
    let endDateFormatted = '';

    if (start) {
      const [year, month] = start.split('-');
      const date = new Date(year, month - 1);
      startDateFormatted = date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    }

    if (isCurrent) {
      endDateFormatted = 'En cours'; // Ou 'Présent', selon votre préférence
    } else if (end) {
      const [year, month] = end.split('-');
      const date = new Date(year, month - 1);
      endDateFormatted = date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    }

    if (startDateFormatted && endDateFormatted) {
      return `${startDateFormatted} - ${endDateFormatted}`;
    } else if (startDateFormatted) {
      return startDateFormatted;
    }
    return '';
  };

  return (
    <div className="p-8 font-sans text-sm items-center justify-center text-gray-800 bg-white">
      <div className="grid grid-cols-3 gap-8">
        {/* Colonne de gauche (contact & compétences) */}
        <div className="col-span-1 pr-8 border-r border-gray-200">
          <div className="w-40 h-40 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden cursor-pointer border-2 border-gray-300 dark:border-gray-600">
            {personalInfo.photo ? (
              <img 
                src={personalInfo.photo} 
                alt="Profile" 
              />
            ) : (
              <svg 
                className="w-16 h-16 text-gray-400 dark:text-gray-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="1.5" 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                />
              </svg>
            )}
          </div>
          <h1 className="text-3xl font-bold text-blue-700">{personalInfo.name}</h1>
          <h2 className="text-md font-semibold text-gray-600 mb-6">{personalInfo.title}</h2>
          
          <div className="space-y-3">
            <div className="flex items-center"><Mail size={14} className="mr-2 text-blue-600" /><span>{personalInfo.email}</span></div>
            <div className="flex items-center"><Phone size={14} className="mr-2 text-blue-600" /><span>{personalInfo.phone}</span></div>
            <div className="flex items-center"><MapPin size={14} className="mr-2 text-blue-600" /><span>{personalInfo.location}</span></div>
            <div className="flex items-center"><Linkedin size={14} className="mr-2 text-blue-600" /><span>{personalInfo.linkedin}</span></div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-bold text-blue-700 border-b-2 border-blue-200 pb-1 mb-3">Compétences</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index}
                  className="inline-flex items-center justify-center
                  px-3 py-1 rounded-full text-sm font-medium
                  bg-blue-100 dark:bg-blue-900 text-teal-800 dark:text-teal-200
                  whitespace-nowrap overflow-hidden text-ellipsis"
                >
                  <span className="block text-center leading-normal w-full">{skill}</span>
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-8">
            <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-600 pb-1 mb-4">Langues</h3>
            {languages.length > 0 ? (
              <div className="flex flex-wrap gap-2"> {/* Utilise flexbox et gap pour un espacement moderne */}
                {languages.map((lang, index) => (
                  <span
                    key={index} // L'index est acceptable ici si les langues ne sont pas éditées individuellement
                    className="inline-flex px-3 text-sm font-medium"
                  >
                    <span className="block text-center leading-normal">{lang.name} <span className="ml-2 font-normal opacity-80">({lang.level})</span></span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune langue ajoutée.</p>
            )}
          </div>

          <section className="mt-8">
            <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-600 pb-1 mb-4">Centres d'intérêt</h3>
            {interests.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center justify-center
                    px-3 py-1 rounded-full text-sm font-medium
                    bg-blue-100 dark:bg-blue-900 text-teal-800 dark:text-teal-200
                    whitespace-nowrap overflow-hidden text-ellipsis
                    min-h-8"
                  >
                    <span className="block text-center leading-normal w-full">{interest}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm">Aucun centre d'intérêt ajouté.</p>
            )}
          </section>
        </div>

        {/* Colonne de droite (expériences & formation) */}
        <div className="col-span-2">
          <section>
            <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-600 pb-1 mb-4">Expériences Professionnelles</h3>
            {experience.map((exp) => ( // Supprimez 'index' si vous utilisez 'exp.id' comme key
              <div key={exp.id} className="mb-4 last:mb-0"> {/* Utilisez exp.id comme key */}
                <h4 className="font-bold text-lg text-gray-800 dark:text-gray-200">{exp.title}</h4> {/* Utilisation de exp.title */}
                <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>{exp.company} - {exp.location}</span> {/* Afficher location ici */}
                  <span className="font-medium">{formatExperienceDate(exp)}</span> {/* Appel de la fonction de formatage */}
                </div>
                {exp.description && (
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap"> {/* whitespace-pre-wrap pour les retours à la ligne */}
                        {exp.description}
                    </p>
                )}
              </div>
            ))}
          </section>

          <section className="mt-8">
            <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-600 pb-1 mb-4">Formations</h3>
            {education.map((edu) => ( // Utilisez 'edu.id' comme key au lieu de 'index'
              <div key={edu.id} className="mb-4 last:mb-0">
                <h4 className="font-bold text-lg text-gray-800 dark:text-gray-200">
                  {edu.degree} {edu.fieldOfStudy && <span className="font-normal text-base text-gray-700 dark:text-gray-300">en {edu.fieldOfStudy}</span>}
                </h4>
                <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>{edu.institution} - {edu.location}</span> {/* Afficher institution et localisation */}
                  <span className="font-medium">{formatEducationDate(edu)}</span> {/* Appeler la fonction de formatage */}
                </div>
                {edu.description && (
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;