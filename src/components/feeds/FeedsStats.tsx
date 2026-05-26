import { motion } from 'framer-motion';
import {
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { postStatsData } from '../../data/mockFeeds';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const statCards = [
  {
    label: 'Tổng bài viết',
    value: postStatsData.totalPosts,
    icon: FileText,
    trend: 12.3,
    accentColor: 'from-blue-500 via-purple-500 to-pink-500',
    bgColor: 'from-blue-500/10 via-purple-500/10 to-pink-500/10',
  },
  {
    label: 'Đang hoạt động',
    value: postStatsData.activePosts,
    icon: CheckCircle,
    trend: 8.7,
    accentColor: 'from-emerald-500 to-teal-500',
    bgColor: 'from-emerald-500/10 to-teal-500/10',
  },
  {
    label: 'Chờ duyệt',
    value: postStatsData.pendingPosts,
    icon: Clock,
    trend: -3.2,
    accentColor: 'from-amber-500 to-orange-500',
    bgColor: 'from-amber-500/10 to-orange-500/10',
  },
  {
    label: 'Đã báo cáo',
    value: postStatsData.reportedPosts,
    icon: AlertTriangle,
    trend: 0,
    accentColor: 'from-red-500 to-rose-500',
    bgColor: 'from-red-500/10 to-rose-500/10',
  },
];

export default function FeedsStats() {
  return (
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
                      {stat.trend !== 0 && (
                        <>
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
                        </>
                      )}
                      {stat.trend === 0 && (
                        <span className="text-xs font-medium text-text-tertiary">
                          Không có thay đổi
                        </span>
                      )}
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
  );
}
