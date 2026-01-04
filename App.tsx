import { useState, useEffect } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AdminHeader } from './components/AdminHeader';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { BachelorScholarshipsPage } from './pages/BachelorScholarshipsPage';
import { MastersScholarshipsPage } from './pages/MastersScholarshipsPage';
import { PhDScholarshipsPage } from './pages/PhDScholarshipsPage';
import { ScholarshipDetailPage } from './pages/ScholarshipDetailPage';
import { AdmissionDetailPage } from './pages/AdmissionDetailPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { VisaDetailPage } from './pages/VisaDetailPage';
import { PartnerDetailPage } from './pages/PartnerDetailPage';
import { VisasPage } from './pages/VisasPage';
import { StudentVisaPage } from './pages/StudentVisaPage';
import { TouristVisaPage } from './pages/TouristVisaPage';
import { OtherVisaPage } from './pages/OtherVisaPage';
import { CoursesPage } from './pages/CoursesPage';
import { BlogsPage } from './pages/BlogsPage';
import { PartnersPage } from './pages/PartnersPage';
import { ContactPage } from './pages/ContactPage';
import { ApplicationFormPage } from './pages/ApplicationFormPage';
import { FAQPage } from './pages/FAQPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminResetPassword } from './pages/admin/AdminResetPassword';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminAdmissions } from './pages/admin/AdminAdmissions';
import { AdminScholarships } from './pages/admin/AdminScholarships';
import { AdminVisas } from './pages/admin/AdminVisas';
import { AdminBlogs } from './pages/admin/AdminBlogs';
import { AdminPartners } from './pages/admin/AdminPartners';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminApplications } from './pages/admin/AdminApplications';
import { isAdminAuthenticated } from './lib/auth';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Handle both path-based and hash-based routing
    const handleRouteChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash.slice(1);

      // Check if we're on admin path
      if (path.startsWith('/admin')) {
        const adminPath = path.replace('/admin', 'admin');
        setCurrentPage(adminPath || 'admin');
      } else {
        setCurrentPage(hash || 'home');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const renderPage = () => {
    // Check if trying to access admin pages (but not login/reset pages)
    const isProtectedAdminPage = currentPage.startsWith('admin') &&
      currentPage !== 'admin/login' &&
      currentPage !== 'admin/reset-password';

    if (isProtectedAdminPage) {
      // Check authentication without causing loops
      const isAuthenticated = isAdminAuthenticated();
      if (!isAuthenticated) {
        // Use replace to avoid back button issues
        window.location.replace('/admin/login');
        return null;
      }
    }

    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'scholarships':
        return <ScholarshipsPage />;
      case 'scholarships-bachelor':
        return <BachelorScholarshipsPage />;
      case 'scholarships-masters':
        return <MastersScholarshipsPage />;
      case 'scholarships-phd':
        return <PhDScholarshipsPage />;
      case 'scholarship-detail':
        return <ScholarshipDetailPage />;
      case 'admission-detail':
        return <AdmissionDetailPage />;
      case 'blog-detail':
        return <BlogDetailPage />;
      case 'visa-detail':
        return <VisaDetailPage />;
      case 'partner-detail':
        return <PartnerDetailPage />;
      case 'visa':
      case 'visa-assistance':
      case 'visas':
        return <VisasPage />;
      case 'visa-student':
        return <StudentVisaPage />;
      case 'visa-tourist':
        return <TouristVisaPage />;
      case 'visa-others':
        return <OtherVisaPage />;
      case 'courses':
        return <CoursesPage />;
      case 'blogs':
        return <BlogsPage />;
      case 'partners':
        return <PartnersPage />;
      case 'contact':
        return <ContactPage />;
      case 'apply':
        return <ApplicationFormPage />;
      case 'faq':
        return <FAQPage />;
      case 'terms':
      case 'terms-conditions':
        return <TermsPage />;
      case 'admin/login':
        return <AdminLoginPage />;
      case 'admin/reset-password':
        return <AdminResetPassword />;
      case 'admin':
        return <AdminDashboard />;
      case 'admin/admissions':
        return <AdminAdmissions />;
      case 'admin/scholarships':
        return <AdminScholarships />;
      case 'admin/visas':
        return <AdminVisas />;
      case 'admin/blogs':
        return <AdminBlogs />;
      case 'admin/partners':
        return <AdminPartners />;
      case 'admin/applications':
        return <AdminApplications />;
      case 'admin/settings':
        return <AdminSettings />;
      default:
        return <NotFoundPage />;
    }
  };

  // Check if current page is admin
  const isAdminPage = currentPage.startsWith('admin');
  const isLoginPage = currentPage === 'admin/login' || currentPage === 'admin/reset-password';

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        {isAdminPage && !isLoginPage ? <AdminHeader /> : !isAdminPage ? <Navbar /> : null}
        <main>{renderPage()}</main>
        {!isAdminPage && <Footer />}
        {!isAdminPage && <WhatsAppButton />}
      </div>
    </ThemeProvider>
  );
}
