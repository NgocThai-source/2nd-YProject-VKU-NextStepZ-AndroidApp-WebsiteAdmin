import { Bell, Search, LogOut } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TopBarProps {
  title?: string;
}

export default function TopBar({ title }: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, message: 'Có 3 đơn đăng ký nhà tuyển dụng mới cần duyệt', time: '5 phút trước', unread: true },
    { id: 2, message: 'Người dùng USR004 bị báo cáo vi phạm', time: '1 giờ trước', unread: true },
    { id: 3, message: 'Hệ thống backup hoàn tất lúc 02:00', time: '6 giờ trước', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications]);

  return (
    <header
      className="h-[72px] flex items-center justify-between px-6 relative z-40"
      style={{
        background: 'rgba(10,14,26,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-text-primary">{title || 'NextStepZ Admin'}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 280 }}
              exit={{ opacity: 0, width: 0 }}
              className="absolute right-0 top-1/2 -translate-y-1/2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm..."
                autoFocus
                className="w-full bg-bg-surface-variant border border-white/10 rounded-glass pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder-text-tertiary focus:outline-none focus:border-purple-500 transition-all"
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
            </motion.div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-text-primary transition-all duration-200"
            >
              <Search size={18} />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-text-primary transition-all duration-200 relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-[9998]"
                onClick={() => setShowNotifications(false)}
              />
              {/* Dropdown */}
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 p-1 z-[9999] rounded-2xl"
                style={{ background: 'rgba(17, 24, 39, 0.95)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div className="px-4 py-3 border-b border-white/10">
                  <h3 className="text-sm font-semibold text-text-primary">Thông báo</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors rounded-lg mx-1 ${
                        notif.unread ? 'bg-purple-500/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {notif.unread && (
                          <span className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                        )}
                        <div className={notif.unread ? '' : 'ml-5'}>
                          <p className="text-sm text-text-primary leading-snug">{notif.message}</p>
                          <p className="text-xs text-text-tertiary mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-white/10">
                  <button className="text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors">
                    Xem tất cả thông báo
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-200">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-text-primary leading-tight">Admin</p>
            <p className="text-xs text-text-tertiary">Quản trị viên</p>
          </div>
        </div>

        {/* Logout */}
        <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-red-500/10 flex items-center justify-center text-text-secondary hover:text-red-400 transition-all duration-200">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
