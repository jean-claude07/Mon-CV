// src/App.js
import { AppProvider } from './contexts/AppContext';
import PersonalInfo from './components/Editor/PersonalInfo';
import LivePreview from './components/Preview/LivePreview';
import Header from './components/UI/Header';
import Home from './components/Home/Home';
import Skills from './components/Editor/Skills';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css'; // Assurez-vous que votre index.css est importé ici
import Experience from './components/Editor/Experience';
import Education from './components/Editor/Education';
import Languages from './components/Editor/Languages';
import Interests from './components/Editor/Interests';


function App() {
  return (
    <Router>
      <AppProvider>
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/editor" element={
              <>
                <Header />
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 md:p-8 mx-auto max-w-screen-2xl">
                  {/* Colonne de l'éditeur */}
                  <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 border-b-2 border-blue-200 dark:border-gray-700 pb-2">
                      Éditeur de CV
                    </h2>
                    <PersonalInfo />
                    <Skills />
                    <Experience />
                    <Education />
                    <Languages />
                    <Interests />
                  </div>
                  {/* Colonne de l'aperçu */}
                  <div className='lg:col-span-2'>
                    <LivePreview />
                  </div>
                </main>
              </>
            } />
          </Routes>
        </div>
      </AppProvider>
    </Router>
  );
}


export default App;