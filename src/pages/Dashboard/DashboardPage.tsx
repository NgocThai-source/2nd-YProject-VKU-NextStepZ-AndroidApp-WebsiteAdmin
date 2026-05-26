import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  Building2,
  ShieldOff,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard';
import { statsData } from '../../data/mockUsers';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const statCards = [
  {
    label: 'Tổng người dùng',
    value: statsData.totalUsers,
    icon: Users,
    trend: 12.5,
    gradient: true,
    accentColor: 'from-blue-500 via-purple-500 to-pink-500',
    bgColor: 'from-blue-500/10 via-purple-500/10 to-pink-500/10',
  },
  {
    label: 'Sinh viên',
    value: statsData.students,
    icon: GraduationCap,
    trend: 8.2,
    gradient: false,
    accentColor: 'from-cyan-500 to-blue-500',
    bgColor: 'from-cyan-500/10 to-blue-500/10',
  },
  {
    label: 'Nhà tuyển dụng',
    value: statsData.employers,
    icon: Building2,
    trend: 15.0,
    gradient: false,
    accentColor: 'from-emerald-500 to-teal-500',
    bgColor: 'from-emerald-500/10 to-teal-500/10',
  },
  {
    label: 'Tài khoản bị khóa',
    value: statsData.locked,
    icon: ShieldOff,
    trend: -5.0,
    gradient: false,
    accentColor: 'from-red-500 to-rose-500',
    bgColor: 'from-red-500/10 to-rose-500/10',
  },
];

const recentActivities = [
  { id: 1, user: 'FPT Software', action: 'đăng ký nhà tuyển dụng', time: '5 phút trước', type: 'pending' },
  { id: 2, user: 'Nguyễn Thanh Mai', action: 'đăng nhập hệ thống', time: '12 phút trước', type: 'active' },
  { id: 3, user: 'Shopee Việt Nam', action: 'đăng tin tuyển dụng mới', time: '25 phút trước', type: 'active' },
  { id: 4, user: 'Phạm Thu Hà', action: 'bị khóa tài khoản', time: '1 giờ trước', type: 'locked' },
  { id: 5, user: 'Grab Việt Nam', action: 'đăng ký nhà tuyển dụng', time: '2 giờ trước', type: 'pending' },
  { id: 6, user: 'Võ Thanh Sơn', action: 'bị khóa tài khoản', time: '3 giờ trước', type: 'locked' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-bold text-text-primary">Tổng quan hệ thống</h1>
        <p className="text-text-secondary mt-1 text-sm">Xin chào, chào mừng bạn quay trở lại NextStepZ Admin.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} variants={itemVariants}>
              <GlassCard hover className="relative overflow-hidden">
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-50`}
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-text-primary mt-1">
                        {stat.value}
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        <TrendingUp
                          size={14}
                          className={stat.trend >= 0 ? 'text-emerald-400' : 'text-red-400'}
                        />
                        <span
                          className={`text-xs font-medium ${
                            stat.trend >= 0 ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {stat.trend >= 0 ? '+' : ''}
                          {stat.trend}% tháng này
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.accentColor} flex items-center justify-center shadow-lg`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-text-primary">Thống kê nhanh</h2>
            <button className="text-xs text-purple-400 hover:text-purple-300 font-medium flex items-center gap-1 transition-colors">
              Xem chi tiết <ArrowRight size={12} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mx-auto mb-2">
                <CheckCircle size={20} className="text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{statsData.active}</p>
              <p className="text-xs text-text-tertiary mt-1">Hoạt động</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mx-auto mb-2">
                <Clock size={20} className="text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{statsData.pending}</p>
              <p className="text-xs text-text-tertiary mt-1">Chờ duyệt</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-2">
                <GraduationCap size={20} className="text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{statsData.students}</p>
              <p className="text-xs text-text-tertiary mt-1">Sinh viên</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mx-auto mb-2">
                <Building2 size={20} className="text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-text-primary">{statsData.employers}</p>
              <p className="text-xs text-text-tertiary mt-1">Nhà tuyển dụng</p>
            </div>
          </div>

          {/* Mini Chart Placeholder */}
          <div className="mt-5 bg-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-text-primary">Lượng đăng ký</span>
              <span className="text-xs text-text-tertiary">30 ngày qua</span>
            </div>
            <div className="flex items-end gap-1.5 h-24">
              {[40, 55, 45, 70, 60, 80, 65, 90, 75, 85, 95, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-500/30 to-purple-500/60"
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-text-tertiary">T1</span>
              <span className="text-[10px] text-text-tertiary">T10</span>
              <span className="text-[10px] text-text-tertiary">T30</span>
            </div>
          </div>
        </GlassCard>

        {/* Recent Activity */}
        <GlassCard>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-text-primary">Hoạt động gần đây</h2>
          </div>

          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-colors"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    activity.type === 'pending'
                      ? 'bg-amber-500/10'
                      : activity.type === 'locked'
                      ? 'bg-red-500/10'
                      : 'bg-emerald-500/10'
                  }`}
                >
                  {activity.type === 'pending' ? (
                    <Clock size={16} className="text-amber-400" />
                  ) : activity.type === 'locked' ? (
                    <AlertTriangle size={16} className="text-red-400" />
                  ) : (
                    <CheckCircle size={16} className="text-emerald-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary leading-snug">
                    <span className="font-medium">{activity.user}</span>{' '}
                    <span className="text-text-secondary">{activity.action}</span>
                  </p>
                  <p className="text-xs text-text-tertiary mt-0.5">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
