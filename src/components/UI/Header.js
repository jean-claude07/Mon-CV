// src/components/UI/Header.js
import { useContext, useRef } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Moon, Sun, Upload, FileText, FileJson, FileType } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { saveAs } from 'file-saver';
import HtmlDocx from 'html-docx-js/dist/html-docx';


const Header = () => {
  const { theme, setTheme, template, setTemplate, formData, setFormData } = useContext(AppContext);
  const fileInputRef = useRef(null);

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleExportPDF = () => {
    const element = document.getElementById('cv-preview-content');
    const opt = {
      margin: 0,
      filename: `CV_${formData.personalInfo.name.replace(' ', '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
  };

  const handleExportDOCX = async () => {
    const element = document.getElementById('cv-preview-content');
    const htmlString = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CV</title></head><body>${element.innerHTML}</body></html>`;
    const fileBuffer = await HtmlDocx(htmlString, null, {
      table: { row: { cantSplit: true } },
      footer: true,
      pageNumber: true,
    });
    saveAs(fileBuffer, `CV_${formData.personalInfo.name.replace(' ', '_')}.docx`);
  };

  const handleExportJSON = () => {
    const jsonString = JSON.stringify(formData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    saveAs(blob, `CV_data_${formData.personalInfo.name.replace(' ', '_')}.json`);
  };

  const handleImportJSON = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          setFormData(importedData);
          alert('Données importées avec succès !');
        } catch (error) {
          alert('Erreur lors de l\'importation du fichier JSON.');
          console.error("Failed to parse JSON", error);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
      <h1 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">CVArchitect</h1>
      <div className="flex items-center gap-2 md:gap-4">
        {/* Sélecteur de modèle */}
        <select
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          className="bg-gray-200 dark:bg-gray-700 p-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="modern">Moderne Tech</option>
          <option value="creative">Créatif Marketing</option>
          <option value="finance">Classique Finance</option>
          <option value="graphiste">Graphiste Tech</option>
          <option value="call">Centre d'appel</option>
          <option value="Rh">Resource Humaine</option>
          <option value="CM">Community Manager</option>
        </select>
        
        {/* Boutons d'action */}
        <div className="flex items-center gap-2">
            <button onClick={() => fileInputRef.current.click()} title="Importer JSON" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                <Upload size={20} />
            </button>
            <input type="file" accept=".json" ref={fileInputRef} onChange={handleImportJSON} className="hidden" />

            <button onClick={handleExportJSON} title="Exporter JSON" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><FileJson size={20} /></button>
            <button onClick={handleExportDOCX} title="Télécharger DOCX" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><FileType size={20} /></button>
            <button onClick={handleExportPDF} title="Télécharger PDF" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><FileText size={20} /></button>
        </div>

        <button onClick={handleThemeToggle} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;