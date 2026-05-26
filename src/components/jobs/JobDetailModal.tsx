import { useState } from 'react';
import {
  MapPin,
  DollarSign,
  Clock,
  Users,
  Eye,
  Star,
  Building2,
  Briefcase,
  CheckCircle,
  XCircle,
  Tag,
  Calendar,
  User,
  Flag,
} from 'lucide-react';
import Modal from '../ui/Modal';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import JobBadge from '../ui/JobBadge';
import GradientButton from '../ui/GradientButton';
import {
  getJobBadgeVariant,
  getJobBadgeLabel,
  getJobTypeLabel,
  formatSalary,
} from '../ui/JobBadge';
import type { Job } from '../../types';

interface JobDetailModalProps {
  job: Job | null;
  onClose: () => void;
  onApprove: (job: Job) => void;
  onReject: (job: Job) => void;
  onToggleFeature: (job: Job) => void;
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
      <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={15} className="text-purple-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-sm text-text-primary font-medium leading-snug">{value || '-'}</p>
      </div>
    </div>
  );
}

export default function JobDetailModal({
  job,
  onClose,
  onApprove,
  onReject,
  onToggleFeature,
}: JobDetailModalProps) {
  const [actionLoading, setActionLoading] = useState(false);

  if (!job) return null;

  const handleAction = (action: () => void) => {
    setActionLoading(true);
    setTimeout(() => {
      action();
      setActionLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={!!job}
      onClose={onClose}
      title="Chi tiết tin tuyển dụng"
      size="xl"
    >
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Avatar name={job.nhaTuyenDung.tenCongTy} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-text-primary leading-tight">{job.tieuDe}</h3>
              {job.noiBat && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-400 text-xs font-medium">
                  <Star size={11} className="fill-purple-400" />
                  Nổi bật
                </span>
              )}
              {job.isReported && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 text-xs font-medium border border-red-500/20">
                  <Flag size={11} />
                  Đã báo cáo
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary mt-1">{job.nhaTuyenDung.tenCongTy}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <JobBadge variant={getJobBadgeVariant(job.trangThai)} dot>
                {getJobBadgeLabel(job.trangThai)}
              </JobBadge>
              <Badge variant="neutral">{getJobTypeLabel(job.loaiCongViec)}</Badge>
              <Badge variant="neutral">{job.danhMuc}</Badge>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Users size={16} className="text-emerald-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-text-primary">{job.soLuotUngTuyen}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Ứng tuyển</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Eye size={16} className="text-blue-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-text-primary">{job.soLuotXem.toLocaleString()}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Lượt xem</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <DollarSign size={16} className="text-amber-400 mx-auto mb-1" />
            <p className="text-sm font-bold text-text-primary">{formatSalary(job.salary)}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Mức lương</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Clock size={16} className="text-purple-400 mx-auto mb-1" />
            <p className="text-sm font-bold text-text-primary">
              {new Date(job.ngayHetHan) < new Date() ? 'Đã hết hạn' : 'Còn hạn'}
            </p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Hạn nộp</p>
          </div>
        </div>

        {/* Job Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <InfoRow icon={MapPin} label="Địa điểm" value={`${job.diaChi}, ${job.quanHuyen ? job.quanHuyen + ', ' : ''}${job.tinhThanhPho}`} />
          <InfoRow icon={Briefcase} label="Kinh nghiệm" value={job.kinhNghiem} />
          <InfoRow icon={Calendar} label="Ngày đăng" value={formatDate(job.ngayTao)} />
          <InfoRow icon={Calendar} label="Hạn nộp" value={formatDate(job.ngayHetHan)} />
        </div>

        {/* Tags */}
        {job.tags.length > 0 && (
          <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Tag size={15} className="text-purple-400" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/5 text-text-secondary text-xs border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Description Sections */}
        <div className="space-y-3">
          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
            <h4 className="text-sm font-semibold text-text-primary mb-2">Mô tả công việc</h4>
            <div className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
              {job.moTa}
            </div>
          </div>

          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
            <h4 className="text-sm font-semibold text-text-primary mb-2">Yêu cầu ứng viên</h4>
            <div className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
              {job.yeuCau}
            </div>
          </div>

          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
            <h4 className="text-sm font-semibold text-text-primary mb-2">Quyền lợi</h4>
            <div className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
              {job.quyenLoi}
            </div>
          </div>
        </div>

        {/* Employer Info */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Thông tin nhà tuyển dụng</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <Building2 size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Tên công ty</p>
                <p className="text-sm text-text-primary font-medium truncate">{job.nhaTuyenDung.tenCongTy}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <User size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Người đăng</p>
                <p className="text-sm text-text-primary font-medium truncate">{job.nhaTuyenDung.hoVaTen}</p>
              </div>
            </div>
            <div className="sm:col-span-2 flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <MapPin size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Địa chỉ công ty</p>
                <p className="text-sm text-text-primary font-medium">{job.nhaTuyenDung.diaChiCongTy}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2 sticky bottom-0 bg-bg-card pb-1">
          {job.isReported && (
            <>
              <GradientButton
                variant="danger"
                onClick={() => handleAction(() => onReject(job))}
                loading={actionLoading}
                icon={<XCircle size={16} />}
                className="flex-1"
              >
                Xóa tin
              </GradientButton>
              <GradientButton
                variant="success"
                onClick={() => handleAction(() => onApprove(job))}
                loading={actionLoading}
                icon={<CheckCircle size={16} />}
                className="flex-1"
              >
                Bỏ báo cáo
              </GradientButton>
            </>
          )}
          {job.trangThai === 'cho_duyet' && !job.isReported && (
            <>
              <GradientButton
                variant="danger"
                onClick={() => handleAction(() => onReject(job))}
                loading={actionLoading}
                icon={<XCircle size={16} />}
                className="flex-1"
              >
                Từ chối
              </GradientButton>
              <GradientButton
                variant="success"
                onClick={() => handleAction(() => onApprove(job))}
                loading={actionLoading}
                icon={<CheckCircle size={16} />}
                className="flex-1"
              >
                Duyệt tin
              </GradientButton>
            </>
          )}
          <GradientButton
            variant="glass"
            onClick={() => handleAction(() => onToggleFeature(job))}
            loading={actionLoading}
            icon={<Star size={16} className={job.noiBat ? 'fill-yellow-400' : ''} />}
            className="flex-1"
          >
            {job.noiBat ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}
