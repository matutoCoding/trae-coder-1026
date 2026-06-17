import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Blocks from '@/pages/Blocks';
import BlockDetail from '@/pages/BlockDetail';
import BlockNew from '@/pages/BlockNew';
import Voyages from '@/pages/Voyages';
import VoyageDetail from '@/pages/VoyageDetail';
import VoyageNew from '@/pages/VoyageNew';
import Sampling from '@/pages/Sampling';
import SampleDetail from '@/pages/SampleDetail';
import SampleNew from '@/pages/SampleNew';
import SampleAnalysis from '@/pages/SampleAnalysis';
import Topography from '@/pages/Topography';
import CTD from '@/pages/CTD';
import Environment from '@/pages/Environment';
import Equipment from '@/pages/Equipment';
import ROV from '@/pages/ROV';
import Maintenance from '@/pages/Maintenance';
import Assessment from '@/pages/Assessment';
import AssessmentDetail from '@/pages/AssessmentDetail';
import AssessmentNew from '@/pages/AssessmentNew';
import Reports from '@/pages/Reports';
import ReportGenerate from '@/pages/ReportGenerate';
import ReportPreview from '@/pages/ReportPreview';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/blocks" element={<Blocks />} />
          <Route path="/blocks/new" element={<BlockNew />} />
          <Route path="/blocks/:id" element={<BlockDetail />} />
          <Route path="/voyages" element={<Voyages />} />
          <Route path="/voyages/new" element={<VoyageNew />} />
          <Route path="/voyages/:id" element={<VoyageDetail />} />
          <Route path="/sampling" element={<Sampling />} />
          <Route path="/sampling/new" element={<SampleNew />} />
          <Route path="/sampling/:id" element={<SampleDetail />} />
          <Route path="/sampling/:id/analysis" element={<SampleAnalysis />} />
          <Route path="/data/topography" element={<Topography />} />
          <Route path="/data/ctd" element={<CTD />} />
          <Route path="/data/environment" element={<Environment />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/equipment/rov" element={<ROV />} />
          <Route path="/equipment/maintenance" element={<Maintenance />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/assessment/new" element={<AssessmentNew />} />
          <Route path="/assessment/:id" element={<AssessmentDetail />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reports/generate" element={<ReportGenerate />} />
          <Route path="/reports/:id/preview" element={<ReportPreview />} />
        </Routes>
      </Layout>
    </Router>
  );
}
