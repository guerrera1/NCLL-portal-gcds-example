import { Route, Routes } from 'react-router-dom';
import DemoLayout from './components/DemoLayout.jsx';
import ConfirmationPage from './pages/ConfirmationPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import FrequencyPage from './pages/FrequencyPage.jsx';
import GeneralPage from './pages/GeneralPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LicenceAreaPage from './pages/LicenceAreaPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PortalPage from './pages/PortalPage.jsx';
import ReviewPage from './pages/ReviewPage.jsx';
import TechnicalPage from './pages/TechnicalPage.jsx';

export default function App() {
  return (
    <DemoLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/applications/new/frequency" element={<FrequencyPage />} />
        <Route path="/applications/new/general" element={<GeneralPage />} />
        <Route path="/applications/new/contact" element={<ContactPage />} />
        <Route path="/applications/new/technical" element={<TechnicalPage />} />
        <Route path="/applications/new/area" element={<LicenceAreaPage />} />
        <Route path="/applications/new/review" element={<ReviewPage />} />
        <Route path="/applications/new/confirmation" element={<ConfirmationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </DemoLayout>
  );
}
