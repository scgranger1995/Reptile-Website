import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import CareGuidesPage from './pages/CareGuidesPage';
import CareGuidesCategory from './pages/CareGuidesCategory';
import CareGuideArticle from './pages/CareGuideArticle';
import SpeciesIndexPage from './pages/SpeciesIndexPage';
import SpeciesDetailPage from './pages/SpeciesDetailPage';
import DIYBuildsPage from './pages/DIYBuildsPage';
import DIYBuildsCategory from './pages/DIYBuildsCategory';
import DIYBuildArticle from './pages/DIYBuildArticle';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import LoginPage from './pages/LoginPage';
import SubscribePage from './pages/SubscribePage';
import NotFoundPage from './pages/NotFoundPage';

// Admin imports
import { AdminAuthProvider } from './admin/context/AdminAuthContext';
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import SpeciesList from './admin/pages/SpeciesList';
import SpeciesEditor from './admin/pages/SpeciesEditor';
import CareGuidesList from './admin/pages/CareGuidesList';
import CareGuideEditor from './admin/pages/CareGuideEditor';
import DIYProjectsList from './admin/pages/DIYProjectsList';
import DIYProjectEditor from './admin/pages/DIYProjectEditor';
import PageList from './admin/pages/PageList';
import PageEditor from './admin/pages/PageEditor';

const App: React.FC = () => {
  return (
    <Routes>
      {/* Public routes - UNTOUCHED */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/care-guides" element={<CareGuidesPage />} />
        <Route path="/care-guides/:category" element={<CareGuidesCategory />} />
        <Route path="/care-guides/article/:slug" element={<CareGuideArticle />} />
        <Route path="/species" element={<SpeciesIndexPage />} />
        <Route path="/species/:slug" element={<SpeciesDetailPage />} />
        <Route path="/diy-builds" element={<DIYBuildsPage />} />
        <Route path="/diy-builds/:category" element={<DIYBuildsCategory />} />
        <Route path="/diy-builds/article/:slug" element={<DIYBuildArticle />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/subscribe" element={<SubscribePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin routes */}
      <Route path="/admin/login" element={<AdminAuthProvider><AdminLogin /></AdminAuthProvider>} />
      <Route path="/admin" element={<AdminAuthProvider><AdminLayout /></AdminAuthProvider>}>
        <Route index element={<AdminDashboard />} />
        <Route path="species" element={<SpeciesList />} />
        <Route path="species/new" element={<SpeciesEditor />} />
        <Route path="species/:id/edit" element={<SpeciesEditor />} />
        <Route path="care-guides" element={<CareGuidesList />} />
        <Route path="care-guides/new" element={<CareGuideEditor />} />
        <Route path="care-guides/:id/edit" element={<CareGuideEditor />} />
        <Route path="diy-projects" element={<DIYProjectsList />} />
        <Route path="diy-projects/new" element={<DIYProjectEditor />} />
        <Route path="diy-projects/:id/edit" element={<DIYProjectEditor />} />
        <Route path="pages" element={<PageList />} />
        <Route path="pages/:pageId/edit" element={<PageEditor />} />
      </Route>
    </Routes>
  );
};

export default App;
