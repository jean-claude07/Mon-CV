// src/components/Preview/LivePreview.js
import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

import ModernTemplate from '../Templates/ModernTemplate';
import CreativeTemplate from '../Templates/CreativeTemplate';
import FinanceTemplate from '../Templates/FinanceTemplate';
import GraphisteTemplate from '../Templates/GraphisteTemplate';
import CallTemplate from '../Templates/CallTemplate';
import RhTemplate from '../Templates/RhTemplate';
import CmTemplate from '../Templates/CmTemplate';

const templates = {
  modern: ModernTemplate,
  creative: CreativeTemplate,
  finance: FinanceTemplate,
  graphiste: GraphisteTemplate,
  call: CallTemplate,
  Rh: RhTemplate,
  CM: CmTemplate
};

const LivePreview = () => {
  const { formData, template } = useContext(AppContext);
  const SelectedTemplate = templates[template];

  return (
    <div className="sticky top-24">
      <div id="cv-preview-content" className="bg-white shadow-lg rounded-lg overflow-hidden">
        <SelectedTemplate data={formData} />
      </div>
    </div>
  );
};

export default LivePreview;