import { Mail, Phone, MapPin, Linkedin, Github, Star, Circle } from 'lucide-react';

// Template CV créatif et artistique avec design moderne
const GraphisteTemplate = ({ data }) => {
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
    <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 min-h-screen overflow-hidden">
      {/* Éléments décoratifs de fond */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-30 blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full opacity-40 blur-lg"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full opacity-25 blur-2xl"></div>
      </div>

      <div className="relative z-10 p-8 font-sans text-sm text-gray-800">
        {/* Header avec design artistique */}
        <div className="mb-12 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 rounded-3xl opacity-10 blur-sm"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 via-blue-500 to-teal-400 p-1">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    {personalInfo.photo ? (
                      <img 
                        src={personalInfo.photo} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg 
                        className="w-16 h-16 text-gray-400" 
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
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                  <Star size={16} className="text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">
              {personalInfo.name}
            </h1>
            <h2 className="text-xl font-semibold text-gray-600 mb-6">{personalInfo.title}</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center justify-center bg-purple-50 rounded-lg p-3">
                <Mail size={16} className="mr-2 text-purple-600" />
                <span className="text-gray-700">{personalInfo.email}</span>
              </div>
              <div className="flex items-center justify-center bg-blue-50 rounded-lg p-3">
                <Phone size={16} className="mr-2 text-blue-600" />
                <span className="text-gray-700">{personalInfo.phone}</span>
              </div>
              <div className="flex items-center justify-center bg-teal-50 rounded-lg p-3">
                <MapPin size={16} className="mr-2 text-teal-600" />
                <span className="text-gray-700">{personalInfo.location}</span>
              </div>
              <div className="flex items-center justify-center bg-indigo-50 rounded-lg p-3">
                <Linkedin size={16} className="mr-2 text-indigo-600" />
                <span className="text-gray-700">{personalInfo.linkedin}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne de gauche - Compétences et plus */}
          <div className="lg:col-span-1 space-y-8">
            {/* Compétences */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-xl font-bold text-purple-700 mb-4 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mr-3"></div>
                Compétences
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {skills.map((skill, index) => (
                  <div key={index} className="relative group">
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3 transform group-hover:scale-105 transition-transform duration-200">
                      <div className="flex items-center">
                        <Circle size={8} className="text-purple-500 mr-2" />
                        <span className="font-medium text-gray-800">{skill}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Langues */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full mr-3"></div>
                Langues
              </h3>
              {languages.length > 0 ? (
                <div className="space-y-3">
                  {languages.map((lang, index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-800">{lang.name}</span>
                        <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {lang.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Aucune langue ajoutée.</p>
              )}
            </div>

            {/* Centres d'intérêt */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-xl font-bold text-teal-700 mb-4 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-green-400 rounded-full mr-3"></div>
                Centres d'intérêt
              </h3>
              {interests.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-2 rounded-full text-sm font-medium
                      bg-gradient-to-r from-teal-100 to-green-100 text-teal-800 
                      border border-teal-200 hover:shadow-md transition-shadow duration-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Aucun centre d'intérêt ajouté.</p>
              )}
            </div>
          </div>

          {/* Colonne de droite - Expériences et Formation */}
          <div className="lg:col-span-2 space-y-8">
            {/* Expériences */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full mr-3"></div>
                Expériences Professionnelles
              </h3>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={exp.id} className="relative">
                    <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full"></div>
                    <div className="ml-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-gray-800">{exp.title}</h4>
                        <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full whitespace-nowrap">
                          {formatExperienceDate(exp)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        <span className="font-medium">{exp.company}</span> - {exp.location}
                      </div>
                      {exp.description && (
                        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Formation */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-2xl font-bold text-orange-700 mb-6 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-400 rounded-full mr-3"></div>
                Formations
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={edu.id} className="relative">
                    <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-orange-400 to-red-400 rounded-full"></div>
                    <div className="ml-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-gray-800">
                          {edu.degree} {edu.fieldOfStudy && <span className="font-normal text-base text-gray-700">en {edu.fieldOfStudy}</span>}
                        </h4>
                        <span className="text-sm bg-orange-100 text-orange-700 px-3 py-1 rounded-full whitespace-nowrap">
                          {formatEducationDate(edu)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        <span className="font-medium">{edu.institution}</span> - {edu.location}
                      </div>
                      {edu.description && (
                        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphisteTemplate;