import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const CommunityManagerTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, languages, interests } = data;

  // Formatage des dates (inchangé)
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
    <div className="p-8 font-sans text-gray-800 bg-white">
      {/* En-tête avec style réseaux sociaux */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
            {personalInfo.name}
          </h1>
          <h2 className="text-xl font-semibold text-gray-600 italic">{personalInfo.title}</h2>
        </div>
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
          {personalInfo.photo ? (
            <img src={personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-purple-400">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Colonne de gauche - Contact & Compétences */}
        <div className="col-span-1 pr-8 border-r border-gray-200">
          {/* Section Contact avec style "bulle sociale" */}
          <div className="mb-8 p-6 rounded-xl bg-gray-50">
            <h3 className="text-lg font-bold text-purple-600 mb-3">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-purple-100 mr-3">
                  <Mail size={14} className="text-purple-600" />
                </div>
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-purple-100 mr-3">
                  <Phone size={14} className="text-purple-600" />
                </div>
                <span>{personalInfo.phone}</span>
              </div>
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-purple-100 mr-3">
                  <MapPin size={14} className="text-purple-600" />
                </div>
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-purple-100 mr-3">
                  <Linkedin size={14} className="text-purple-600" />
                </div>
                <span>{personalInfo.linkedin}</span>
              </div>
            </div>
          </div>

          {/* Compétences avec style "badge réseau social" */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-purple-600 mb-3">Compétences</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Langues avec indicateur visuel */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-purple-600 mb-3">Langues</h3>
            {languages.length > 0 ? (
              <div className="space-y-2">
                {languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-gray-500">{lang.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-1.5 rounded-full" 
                        style={{ width: `${(['Débutant', 'Intermédiaire', 'Avancé', 'Courant', 'Natif'].indexOf(lang.level) + 1) * 20}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Aucune langue ajoutée.</p>
            )}
          </div>

          {/* Centres d'intérêt avec style moderne */}
          <div>
            <h3 className="text-lg font-bold text-purple-600 mb-3">Centres d'intérêt</h3>
            {interests.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span key={index} className="px-3 py-1 rounded-full text-sm bg-pink-50 text-pink-700 border border-pink-100">
                    {interest}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Aucun centre d'intérêt ajouté.</p>
            )}
          </div>
        </div>

        {/* Colonne de droite - Expérience & Formation */}
        <div className="col-span-2">
          {/* Expérience avec style "fil d'actualité" */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-4">
              Expériences Professionnelles
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="p-6 rounded-xl bg-gray-50 border-l-4 border-purple-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{exp.title}</h4>
                      <p className="text-purple-600 font-medium">{exp.company} - {exp.location}</p>
                    </div>
                    <span className="text-sm bg-white px-3 py-1 rounded-full shadow-sm">
                      {formatExperienceDate(exp)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="mt-3 text-gray-700 whitespace-pre-wrap">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Formation avec style carte moderne */}
          <section>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 mb-4">
              Formations
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-5 rounded-xl bg-gray-50 border border-gray-200">
                  <h4 className="font-bold text-gray-800">
                    {edu.degree} {edu.fieldOfStudy && <span className="font-normal">en {edu.fieldOfStudy}</span>}
                  </h4>
                  <p className="text-sm text-purple-600 mt-1">{edu.institution}</p>
                  <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                    <span>{edu.location}</span>
                    <span>{formatEducationDate(edu)}</span>
                  </div>
                  {edu.description && (
                    <p className="text-xs text-gray-600 mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CommunityManagerTemplate;