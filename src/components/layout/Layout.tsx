import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useEffect } from 'react';
import { useSidebar } from '../../contexts/SidebarContext';

const pageTitles: Record<string, string> = {
  '/': 'Tổng quan',
  '/users': 'Quản lý người dùng',
  '/jobs': 'Quản lý việc làm',
  '/posts': 'Quản lý bài viết',
  '/settings': 'Cài đặt hệ thống',
};

export default function Layout() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'NextStepZ Admin';
  const { sidebarWidth } = useSidebar();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* Background Orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="transition-all duration-300"
        style={{ marginLeft: sidebarWidth }}
      >
        <TopBar title={title} />

        <main className="p-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
