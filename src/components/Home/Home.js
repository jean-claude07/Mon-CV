 import { Link } from 'react-router-dom';
 import { ArrowRight } from 'lucide-react';

 const Home = () => {
   return (
     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center p-6">
       <div className="max-w-2xl text-center">
         <h1 className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-6 animate-fade-in">
           Créez votre CV professionnel en un clin d'œil.
         </h1>
         <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 animate-fade-in delay-200">
           CVArchitect vous permet de générer des CV interactifs, modernes et personnalisables, sans aucune base de données ni backend requis. Choisissez parmi plusieurs modèles et exportez votre CV au format PDF, DOCX ou JSON.
         </p>
         <Link to="/editor" className="bg-blue-500 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-full shadow-md transition duration-300 ease-in-out animate-pulse hover:animate-none flex items-center gap-2">
           Commencer à créer <ArrowRight size={20} />
         </Link>
       </div>
     </div>
   );
 };

 export default Home;