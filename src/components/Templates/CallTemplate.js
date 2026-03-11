import { Mail, Phone, MapPin, Linkedin, Github, Headphones, Users, MessageSquare, Award, Clock, TrendingUp } from 'lucide-react';

// Template CV spécialisé pour les centres d'appel
const CallTemplate = ({ data }) => {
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
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header avec thème centre d'appel */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full transform -translate-x-12 translate-y-12"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center overflow-hidden">
                    {personalInfo.photo ? (
                      <img 
                        src={personalInfo.photo} 
                        alt="Profile" 
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <svg 
                        className="w-12 h-12 text-blue-600" 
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
                <div className="absolute -top-2 -right-2 bg-green-400 rounded-full p-1">
                  <Headphones size={16} className="text-white" />
                </div>
              </div>
              
              <div>
                <h1 className="text-3xl font-bold mb-2">{personalInfo.name}</h1>
                <h2 className="text-xl font-medium text-blue-100 mb-4">{personalInfo.title}</h2>
                <div className="flex items-center space-x-2 text-blue-100">
                  <MessageSquare size={16} />
                  <span className="text-sm">Spécialiste en Communication Client</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-end">
                    <Mail size={14} className="mr-2" />
                    <span>{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center justify-end">
                    <Phone size={14} className="mr-2" />
                    <span>{personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center justify-end">
                    <MapPin size={14} className="mr-2" />
                    <span>{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center justify-end">
                    <Linkedin size={14} className="mr-2" />
                    <span>{personalInfo.linkedin}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          {/* Colonne de gauche - Compétences centrées sur le service client */}
          <div className="lg:col-span-1 space-y-6">
            {/* Compétences avec icônes spécialisées */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-l-4 border-blue-500">
              <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center">
                <Award className="mr-2" size={20} />
                Compétences Clés
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center bg-white rounded-lg p-3 shadow-sm border border-blue-100">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Langues avec niveau de service */}
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border-l-4 border-green-500">
              <h3 className="text-lg font-bold text-green-700 mb-4 flex items-center">
                <Users className="mr-2" size={20} />
                Langues de Service
              </h3>
              {languages.length > 0 ? (
                <div className="space-y-3">
                  {languages.map((lang, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 shadow-sm border border-green-100">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-800">{lang.name}</span>
                        <div className="flex items-center">
                          <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                            <div 
                              className="h-full bg-green-500 rounded-full" 
                              style={{ 
                                width: lang.level === 'Débutant' ? '25%' : 
                                       lang.level === 'Intermédiaire' ? '50%' : 
                                       lang.level === 'Avancé' ? '75%' : '100%' 
                              }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600">{lang.level}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Aucune langue ajoutée.</p>
              )}
            </div>

            {/* Centres d'intérêt */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-purple-500">
              <h3 className="text-lg font-bold text-purple-700 mb-4 flex items-center">
                <TrendingUp className="mr-2" size={20} />
                Centres d'Intérêt
              </h3>
              {interests.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                      bg-purple-100 text-purple-800 border border-purple-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Aucun centre d'intérêt ajouté.</p>
              )}
            </div>

            {/* Section bonus - Disponibilité */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-l-4 border-orange-500">
              <h3 className="text-lg font-bold text-orange-700 mb-4 flex items-center">
                <Clock className="mr-2" size={20} />
                Disponibilité
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-orange-100">
                  <span className="text-gray-600">Horaires flexibles</span>
                  <span className="text-orange-600 font-medium">✓ Disponible</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-orange-100">
                  <span className="text-gray-600">Travail en équipe</span>
                  <span className="text-orange-600 font-medium">✓ Disponible</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-orange-100">
                  <span className="text-gray-600">Formation continue</span>
                  <span className="text-orange-600 font-medium">✓ Motivé(e)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne de droite - Expériences et Formation */}
          <div className="lg:col-span-2 space-y-8">
            {/* Expériences avec focus service client */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Headphones className="mr-3 text-blue-600" size={24} />
                Expériences Professionnelles
              </h3>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-blue-200">
                    <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-2 top-0"></div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-gray-800">{exp.title}</h4>
                        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                          {formatExperienceDate(exp)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-3 flex items-center">
                        <span className="font-medium text-blue-600">{exp.company}</span>
                        <span className="mx-2">•</span>
                        <MapPin size={14} className="mr-1" />
                        <span>{exp.location}</span>
                      </div>
                      {exp.description && (
                        <div className="bg-white rounded-lg p-3 border border-blue-100">
                          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Formation */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Award className="mr-3 text-green-600" size={24} />
                Formation & Certifications
              </h3>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id} className="relative pl-6 border-l-2 border-green-200">
                    <div className="absolute w-4 h-4 bg-green-500 rounded-full -left-2 top-0"></div>
                    <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-gray-800">
                          {edu.degree} {edu.fieldOfStudy && <span className="font-normal text-base text-gray-700">en {edu.fieldOfStudy}</span>}
                        </h4>
                        <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                          {formatEducationDate(edu)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-3 flex items-center">
                        <span className="font-medium text-green-600">{edu.institution}</span>
                        <span className="mx-2">•</span>
                        <MapPin size={14} className="mr-1" />
                        <span>{edu.location}</span>
                      </div>
                      {edu.description && (
                        <div className="bg-white rounded-lg p-3 border border-green-100">
                          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                            {edu.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer avec message d'accroche */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 text-center">
          <p className="text-lg font-medium">
            "Passionné(e) par le service client et la satisfaction des clients, prêt(e) à contribuer au succès de votre équipe !"
          </p>
          <div className="flex justify-center items-center mt-4 space-x-6">
            <div className="flex items-center">
              <Users size={16} className="mr-2" />
              <span className="text-sm">Esprit d'équipe</span>
            </div>
            <div className="flex items-center">
              <MessageSquare size={16} className="mr-2" />
              <span className="text-sm">Communication</span>
            </div>
            <div className="flex items-center">
              <Award size={16} className="mr-2" />
              <span className="text-sm">Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallTemplate;