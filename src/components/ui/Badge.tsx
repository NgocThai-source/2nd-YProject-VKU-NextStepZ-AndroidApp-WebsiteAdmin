import type { ReactNode } from 'react';
import type { UserRole, UserStatus } from '../../types';

type BadgeVariant = 'gradient' | 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'student' | 'employer' | 'active' | 'locked' | 'pending';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

export default function Badge({ variant = 'neutral', children, className = '', dot = false }: BadgeProps) {
  const variantClasses: Record<BadgeVariant, string> = {
    gradient: 'badge-gradient',
    success: 'badge-success',
    error: 'badge-error',
    warning: 'badge-warning',
    info: 'badge-info',
    neutral: 'badge-neutral',
    student: 'badge bg-blue-500/15 text-blue-400 border border-blue-500/20',
    employer: 'badge bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    active: 'badge bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    locked: 'badge bg-red-500/15 text-red-400 border border-red-500/20',
    pending: 'badge bg-amber-500/15 text-amber-400 border border-amber-500/20',
  };

  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            variant === 'success' || variant === 'active' ? 'bg-emerald-400' :
            variant === 'error' || variant === 'locked' ? 'bg-red-400' :
            variant === 'warning' || variant === 'pending' ? 'bg-amber-400' :
            variant === 'info' ? 'bg-blue-400' :
            'bg-current'
          }`}
        />
      )}
      {children}
    </span>
  );
}

export function getRoleBadgeVariant(role: UserRole) {
  return role === 'sinh_vien' ? 'student' : 'employer';
}

export function getStatusBadgeVariant(status: UserStatus) {
  switch (status) {
    case 'active':
      return 'active';
    case 'locked':
      return 'locked';
    case 'pending_approval':
      return 'pending';
    default:
      return 'neutral';
  }
}

export function getRoleLabel(role: UserRole) {
  return role === 'sinh_vien' ? 'Sinh viên' : 'Nhà tuyển dụng';
}

export function getStatusLabel(status: UserStatus) {
  switch (status) {
    case 'active':
      return 'Hoạt động';
    case 'locked':
      return 'Bị khóa';
    case 'pending_approval':
      return 'Chờ duyệt';
    default:
      return status;
  }
}
