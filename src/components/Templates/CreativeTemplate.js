import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const CreativeTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, languages, interests } = data;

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

    return `${startDateFormatted}${endDateFormatted ? ' - ' + endDateFormatted : ''}`;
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

    return `${startDateFormatted}${endDateFormatted ? ' - ' + endDateFormatted : ''}`;
  };

  return (
    <div className="p-10 font-serif bg-gradient-to-br from-pink-50 via-white to-blue-50 text-gray-800">
      <div className="grid grid-cols-3 gap-10">
        {/* Colonne gauche */}
        <aside className="col-span-1 pr-8 border-r-4 border-indigo-300">
          <div className="mb-6 text-center">
            <div className="w-36 h-36 rounded-full border-4 border-indigo-500 mx-auto overflow-hidden shadow-lg">
              {personalInfo.photo ? (
                <img src={personalInfo.photo} alt="Profile" className="object-cover w-full h-full" />
              ) : (
                <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-3xl">CV</div>
              )}
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-indigo-700 uppercase">{personalInfo.name}</h1>
            <h2 className="text-sm italic text-gray-500">{personalInfo.title}</h2>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center"><Mail size={14} className="mr-2 text-indigo-500" />{personalInfo.email}</div>
            <div className="flex items-center"><Phone size={14} className="mr-2 text-indigo-500" />{personalInfo.phone}</div>
            <div className="flex items-center"><MapPin size={14} className="mr-2 text-indigo-500" />{personalInfo.location}</div>
            <div className="flex items-center"><Linkedin size={14} className="mr-2 text-indigo-500" />{personalInfo.linkedin}</div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-bold text-indigo-700 border-b-2 border-indigo-300 pb-1 mb-2">Compétences</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {skills.map((skill, index) => (
                <li key={index} className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full shadow-sm">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-bold text-indigo-700 border-b-2 border-indigo-300 pb-1 mb-2">Langues</h3>
            {languages.map((lang, index) => (
              <p key={index} className="text-sm text-gray-700">
                {lang.name} <span className="opacity-70">({lang.level})</span>
              </p>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-bold text-indigo-700 border-b-2 border-indigo-300 pb-1 mb-2">Centres d’intérêt</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {interests.map((interest, index) => (
                <li key={index} className="px-2 py-1 bg-pink-100 text-pink-800 rounded-full shadow-sm">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Colonne droite */}
        <main className="col-span-2">
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-indigo-700 border-b-4 border-indigo-300 pb-1 mb-4 uppercase tracking-wide">Expériences</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-6">
                <h4 className="text-lg font-bold text-gray-800">{exp.title}</h4>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{exp.company} - {exp.location}</span>
                  <span>{formatExperienceDate(exp)}</span>
                </div>
                <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-2xl font-bold text-indigo-700 border-b-4 border-indigo-300 pb-1 mb-4 uppercase tracking-wide">Formations</h3>
            {education.map((edu) => (
              <div key={edu.id} className="mb-6">
                <h4 className="text-lg font-semibold text-gray-800">{edu.degree} <span className="font-normal">en {edu.fieldOfStudy}</span></h4>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{edu.institution} - {edu.location}</span>
                  <span>{formatEducationDate(edu)}</span>
                </div>
                <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">{edu.description}</p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default CreativeTemplate;
