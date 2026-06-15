import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@/components/layout/Header';
import HotlineBar from '@/components/layout/HotlineBar';
import Home from '@/pages/Home';
import AppointmentPage from '@/pages/appointment/index';
import ReportsPage from '@/pages/reports/index';
import ReportDetailPage from '@/pages/reports/[id]';
import PaymentPage from '@/pages/payment/index';
import NoticesPage from '@/pages/notices/index';
import NoticeDetailPage from '@/pages/notices/[id]';
import ProfilePage from '@/pages/Profile';
import { useAppStore } from '@/store/useAppStore';

function App() {
  const initializeTheme = useAppStore((s) => s.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col" style={{ fontSize: 'var(--font-size-base)' }}>
        <Header />
        <main className="flex-1 pb-28">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/reports/:id" element={<ReportDetailPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="/notices/:id" element={<NoticeDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
        <HotlineBar />
      </div>
    </Router>
  );
}

export default App;
