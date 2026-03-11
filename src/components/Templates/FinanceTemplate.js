import { Mail, Phone, MapPin, Linkedin, Briefcase, Award, GraduationCap, BarChart2, Languages, Heart } from 'lucide-react';

// Ce modèle de CV est optimisé pour un professionnel de la finance.
// Il met l'accent sur un résumé percutant, les compétences techniques, et les certifications.
// Le design est sobre, professionnel et optimisé pour l'export PDF.
const FinanceTemplate = ({ data }) => {
  const { personalInfo, experience, education, skills, languages, interests, certifications, summary } = data;

  // Fonction de formatage des dates (robuste et réutilisable)
  const formatDateRange = (item) => {
    const { startDate, endDate, isCurrent } = item;
    if (!startDate) return '';

    const formatDate = (dateStr) => {
      const [year, month] = dateStr.split('-');
      const date = new Date(year, month - 1);
      return date.toLocaleString('fr-FR', { month: 'short', year: 'numeric' });
    };

    const startFormatted = formatDate(startDate);
    let endFormatted;

    if (isCurrent) {
      endFormatted = 'Présent';
    } else if (endDate) {
      endFormatted = formatDate(endDate);
    }

    return endFormatted ? `${startFormatted} - ${endFormatted}` : startFormatted;
  };

  // Composant réutilisable pour les sections
  const Section = ({ icon, title, children }) => (
    <section className="mb-6">
      <div className="flex items-center mb-3">
        {icon}
        <h3 className="text-xl font-bold text-blue-900 ml-2">{title}</h3>
      </div>
      {children}
    </section>
  );

  return (
    <div className="p-10 font-sans text-gray-800 bg-white shadow-lg">
      <header className="flex items-center mb-8 pb-4 border-b-2 border-gray-200">
        {/* Photo de profil optionnelle */}
        {personalInfo.photo && (
          <div className="w-24 h-24 rounded-full overflow-hidden mr-6 border-2 border-blue-800">
            <img src={personalInfo.photo} alt="Profil" className="w-full h-full object-cover" />
          </div>
        )}
        <div>
          <h1 className="text-4xl font-bold text-blue-900">{personalInfo.name}</h1>
          <h2 className="text-lg font-semibold text-gray-600">{personalInfo.title}</h2>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        {/* Colonne de gauche (Informations de contact & Compétences) */}
        <aside className="col-span-4">
          <div className="space-y-4">
             {/* Contact */}
            <div className="flex items-center text-sm"><Mail size={16} className="mr-3 text-blue-800" /><span>{personalInfo.email}</span></div>
            <div className="flex items-center text-sm"><Phone size={16} className="mr-3 text-blue-800" /><span>{personalInfo.phone}</span></div>
            <div className="flex items-center text-sm"><MapPin size={16} className="mr-3 text-blue-800" /><span>{personalInfo.location}</span></div>
            {personalInfo.linkedin && <div className="flex items-center text-sm"><Linkedin size={16} className="mr-3 text-blue-800" /><span>{personalInfo.linkedin}</span></div>}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <Section icon={<BarChart2 size={20} className="text-blue-900"/>} title="Compétences">
              <div className="flex flex-wrap gap-2">
                {skills?.map((skill, index) => (
                  <span key={index} className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
            </Section>
          </div>
          
          {certifications?.length > 0 && (
            <div className="mt-2 pt-6 border-t border-gray-200">
                <Section icon={<Award size={20} className="text-blue-900"/>} title="Certifications">
                    <ul className="space-y-2 list-inside">
                        {certifications.map((cert, index) => (
                        <li key={index} className="text-sm">
                            <span className="font-semibold">{cert.name}</span>
                            {cert.issuer && <span className="text-gray-600"> - {cert.issuer}</span>}
                        </li>
                        ))}
                    </ul>
                </Section>
            </div>
          )}

          {languages?.length > 0 && (
            <div className="mt-2 pt-6 border-t border-gray-200">
              <Section icon={<Languages size={20} className="text-blue-900"/>} title="Langues">
                <ul className="space-y-1">
                  {languages.map((lang, index) => (
                    <li key={index} className="flex justify-between text-sm">
                      <span>{lang.name}</span>
                      <span className="font-medium text-gray-600">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          )}
          
          {interests?.length > 0 && (
            <div className="mt-2 pt-6 border-t border-gray-200">
              <Section icon={<Heart size={20} className="text-blue-900"/>} title="Centres d'intérêt">
                 <div className="flex flex-wrap gap-2">
                    {interests.map((interest, index) => (
                    <span key={index} className="px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 rounded-md">
                        {interest}
                    </span>
                    ))}
                </div>
              </Section>
            </div>
          )}
        </aside>

        {/* Colonne de droite (Résumé, Expériences & Formations) */}
        <main className="col-span-8">
          {summary && (
            <section className="mb-6">
                <p className="text-base text-gray-700 italic border-l-4 border-blue-200 pl-4">{summary}</p>
            </section>
          )}

          <Section icon={<Briefcase size={20} className="text-blue-900"/>} title="Expériences Professionnelles">
            <div className="space-y-5">
              {experience?.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-lg text-gray-900">{exp.title}</h4>
                    <span className="text-sm font-medium text-blue-700">{formatDateRange(exp)}</span>
                  </div>
                  <p className="text-md font-semibold text-gray-700">{exp.company}, {exp.location}</p>
                  <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-1">
                    {exp.description?.split('\n').filter(line => line.trim() !== '').map((bullet, index) => (
                        <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <div className="mt-2 pt-6 border-t border-gray-200">
            <Section icon={<GraduationCap size={20} className="text-blue-900"/>} title="Formation">
                <div className="space-y-4">
                {education?.map((edu) => (
                    <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                            <h4 className="font-bold text-lg text-gray-900">{edu.degree}</h4>
                            <span className="text-sm font-medium text-blue-700">{formatDateRange(edu)}</span>
                        </div>
                        <p className="text-md font-semibold text-gray-700">{edu.institution}, {edu.location}</p>
                        {edu.fieldOfStudy && <p className="text-sm text-gray-600">Spécialisation : {edu.fieldOfStudy}</p>}
                    </div>
                ))}
                </div>
            </Section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FinanceTemplate;