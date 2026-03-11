import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const RhTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, languages, interests } = data;

  // Formatage des dates pour les expériences professionnelles
  const formatExperienceDate = (exp) => {
    const start = exp.startDate;
    const end = exp.endDate;
    const isCurrent = exp.isCurrent;

    let startDateFormatted = '';
    let endDateFormatted = '';

    if (start) {
      const [year, month] = start.split('-');
      const date = new Date(year, month - 1);
      startDateFormatted = date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    }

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
      return startDateFormatted;
    }
    return '';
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
      endDateFormatted = 'En cours';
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
    <div className="p-8 font-sans text-gray-700 bg-white" style={{ fontSize: '14px', lineHeight: '1.5' }}>
      <div className="flex mb-8 border-b pb-6">
        <div className="w-1/4 pr-6">
          <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-gray-300">
            {personalInfo.photo ? (
              <img 
                src={personalInfo.photo} 
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <svg 
                className="w-12 h-12 text-gray-400" 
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
        <div className="w-3/4">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">{personalInfo.name}</h1>
          <h2 className="text-lg font-semibold text-gray-600 mb-4">{personalInfo.title}</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center">
              <Mail size={14} className="mr-2 text-gray-600" />
              <span>{personalInfo.email}</span>
            </div>
            <div className="flex items-center">
              <Phone size={14} className="mr-2 text-gray-600" />
              <span>{personalInfo.phone}</span>
            </div>
            <div className="flex items-center">
              <MapPin size={14} className="mr-2 text-gray-600" />
              <span>{personalInfo.location}</span>
            </div>
            <div className="flex items-center">
              <Linkedin size={14} className="mr-2 text-gray-600" />
              <span>{personalInfo.linkedin}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Colonne de gauche (compétences, langues, centres d'intérêt) */}
        <div className="w-1/3 pr-6">
          {/* Compétences */}
          <section className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">Compétences</h3>
            <ul className="list-disc pl-5 space-y-1">
              {skills.map((skill, index) => (
                <li key={index} className="text-gray-700">{skill}</li>
              ))}
            </ul>
          </section>

          {/* Langues */}
          <section className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">Langues</h3>
            {languages.length > 0 ? (
              <ul className="space-y-2">
                {languages.map((lang, index) => (
                  <li key={index} className="text-gray-700">
                    <span className="font-medium">{lang.name}</span> - {lang.level}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">Aucune langue ajoutée.</p>
            )}
          </section>

          {/* Centres d'intérêt */}
          <section>
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-1 mb-3">Centres d'intérêt</h3>
            {interests.length > 0 ? (
              <ul className="list-disc pl-5 space-y-1">
                {interests.map((interest, index) => (
                  <li key={index} className="text-gray-700">{interest}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">Aucun centre d'intérêt ajouté.</p>
            )}
          </section>
        </div>

        {/* Colonne de droite (expériences & formation) */}
        <div className="w-2/3">
          {/* Expériences Professionnelles */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 border-b border-gray-300 pb-1 mb-4">Expériences Professionnelles</h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-gray-300 pl-4">
                  <div className="relative pb-2">
                    <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-gray-400"></div>
                    <h4 className="font-bold text-gray-800">{exp.title}</h4>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{exp.company} - {exp.location}</span>
                      <span className="font-medium">{formatExperienceDate(exp)}</span>
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 mt-2 whitespace-pre-wrap">{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Formations */}
          <section>
            <h3 className="text-xl font-bold text-gray-800 border-b border-gray-300 pb-1 mb-4">Formations</h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border-l-2 border-gray-300 pl-4">
                  <div className="relative pb-2">
                    <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-gray-400"></div>
                    <h4 className="font-bold text-gray-800">
                      {edu.degree} {edu.fieldOfStudy && <span className="font-normal">en {edu.fieldOfStudy}</span>}
                    </h4>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{edu.institution} - {edu.location}</span>
                      <span className="font-medium">{formatEducationDate(edu)}</span>
                    </div>
                    {edu.description && (
                      <p className="text-gray-700 mt-2 whitespace-pre-wrap">{edu.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RhTemplate;