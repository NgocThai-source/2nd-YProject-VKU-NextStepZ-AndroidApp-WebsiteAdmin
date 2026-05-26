import type { ReactNode } from 'react';
import type { JobStatus } from '../../types';

type JobBadgeVariant = 'dang_tuyen' | 'da_dong' | 'het_han' | 'cho_duyet' | 'featured' | 'all';

interface JobBadgeProps {
  variant?: JobBadgeVariant;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

export default function JobBadge({ variant = 'dang_tuyen', children, className = '', dot = false }: JobBadgeProps) {
  const variantClasses: Record<JobBadgeVariant, string> = {
    dang_tuyen: 'badge bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    da_dong: 'badge bg-slate-500/15 text-slate-400 border border-slate-500/20',
    het_han: 'badge bg-red-500/15 text-red-400 border border-red-500/20',
    cho_duyet: 'badge bg-amber-500/15 text-amber-400 border border-amber-500/20',
    featured: 'badge bg-purple-500/15 text-purple-400 border border-purple-500/20',
    all: 'badge bg-blue-500/15 text-blue-400 border border-blue-500/20',
  };

  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mr-1.5 ${
            variant === 'dang_tuyen' ? 'bg-emerald-400' :
            variant === 'da_dong' ? 'bg-slate-400' :
            variant === 'het_han' ? 'bg-red-400' :
            variant === 'cho_duyet' ? 'bg-amber-400' :
            variant === 'featured' ? 'bg-purple-400' :
            'bg-current'
          }`}
        />
      )}
      {children}
    </span>
  );
}

export function getJobBadgeVariant(status: JobStatus): JobBadgeVariant {
  return status;
}

export function getJobBadgeLabel(status: JobStatus): string {
  switch (status) {
    case 'dang_tuyen':
      return 'Đang tuyển';
    case 'da_dong':
      return 'Đã đóng';
    case 'het_han':
      return 'Hết hạn';
    case 'cho_duyet':
      return 'Chờ duyệt';
    default:
      return status;
  }
}

export function getJobTypeLabel(type: string): string {
  switch (type) {
    case 'full_time': return 'Toàn thời gian';
    case 'part_time': return 'Bán thời gian';
    case 'internship': return 'Thực tập';
    case 'remote': return 'Từ xa';
    case 'contract': return 'Hợp đồng';
    default: return type;
  }
}

export function formatSalary(salary: { min: number; max: number; type: string }): string {
  if (salary.type === 'negotiable') return 'Thương lượng';
  if (salary.type === 'hidden') return 'Lương không hiển thị';
  if (salary.min === 0 && salary.max === 0) return 'Thương lượng';

  const formatNum = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} triệu`;
    }
    return num.toLocaleString('vi-VN');
  };

  if (salary.min === salary.max || salary.max === 0) {
    return `${formatNum(salary.min)}`;
  }
  return `${formatNum(salary.min)} - ${formatNum(salary.max)}`;
}
