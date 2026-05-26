import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSidebar } from '../../contexts/SidebarContext';

const navItems = [
  { path: '/', label: 'Tổng quan', icon: LayoutDashboard },
  { path: '/users', label: 'Quản lý người dùng', icon: Users },
  { path: '/jobs', label: 'Quản lý việc làm', icon: Briefcase },
  { path: '/posts', label: 'Quản lý bài viết', icon: FileText },
  { path: '/settings', label: 'Cài đặt', icon: Settings },
];

export default function Sidebar() {
  const { collapsed, setCollapsed, sidebarWidth } = useSidebar();
  const location = useLocation();

  return (
    <>
      {/* Spacer to push content */}
      <div style={{ width: sidebarWidth }} className="flex-shrink-0" />

      <motion.aside
        initial={false}
        animate={{ width: sidebarWidth }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 h-screen flex flex-col z-30"
        style={{
          background: 'linear-gradient(180deg, rgba(17,24,39,0.95) 0%, rgba(17,24,39,0.98) 100%)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center px-5 py-6 h-[72px] justify-center">
          <motion.img
            key={collapsed ? 'icon' : 'full'}
            src={collapsed ? '/logo_icon.png' : '/logo_full.png'}
            alt="NextStepZ"
            className="object-contain flex-shrink-0"
            style={{ height: collapsed ? 40 : 48 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          />
        </div>

        {/* Divider */}
        <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="block"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 relative ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-500/10'
                      : 'hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"
                    />
                  )}
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg'
                        : 'bg-white/5'
                    }`}
                  >
                    <Icon
                      size={18}
                      className={isActive ? 'text-white' : 'text-text-secondary'}
                    />
                  </div>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className={`text-sm font-medium truncate ${
                        isActive ? 'text-text-primary' : 'text-text-secondary'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </motion.div>
              </NavLink>
            );
          })}
        </nav>

        {/* Collapse button */}
        <div className="px-3 pb-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-primary transition-all duration-200"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && (
              <span className="text-sm font-medium">Thu gọn</span>
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
