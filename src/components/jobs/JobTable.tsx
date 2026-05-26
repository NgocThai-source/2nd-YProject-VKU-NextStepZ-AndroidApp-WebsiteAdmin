import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  Edit3,
  Trash2,
  Star,
  StarOff,
  MapPin,
  DollarSign,
  Users,
  Flag,
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Avatar from '../ui/Avatar';
import Checkbox from '../ui/Checkbox';
import Badge from '../ui/Badge';
import JobBadge from '../ui/JobBadge';
import {
  getJobBadgeVariant,
  getJobBadgeLabel,
  getJobTypeLabel,
  formatSalary,
} from '../ui/JobBadge';
import type { Job } from '../../types';

interface JobTableProps {
  jobs: Job[];
  selectedJobs: Set<string>;
  onSelectJob: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onView: (job: Job) => void;
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
  onToggleFeature: (job: Job) => void;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  totalItems: number;
}

type SortField = 'tieuDe' | 'nhaTuyenDung.tenCongTy' | 'danhMuc' | 'loaiCongViec' | 'trangThai' | 'ngayTao' | 'soLuotUngTuyen';
type SortDir = 'asc' | 'desc';

function formatDateShort(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN');
}

export default function JobTable({
  jobs,
  selectedJobs,
  onSelectJob,
  onSelectAll,
  onView,
  onEdit,
  onDelete,
  onToggleFeature,
  currentPage,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  totalItems,
}: JobTableProps) {
  const [sortField, setSortField] = useState<SortField>('ngayTao');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';

      switch (sortField) {
        case 'tieuDe':
          aVal = a.tieuDe.toLowerCase();
          bVal = b.tieuDe.toLowerCase();
          break;
        case 'nhaTuyenDung.tenCongTy':
          aVal = a.nhaTuyenDung.tenCongTy.toLowerCase();
          bVal = b.nhaTuyenDung.tenCongTy.toLowerCase();
          break;
        case 'danhMuc':
          aVal = a.danhMuc.toLowerCase();
          bVal = b.danhMuc.toLowerCase();
          break;
        case 'loaiCongViec':
          aVal = a.loaiCongViec;
          bVal = b.loaiCongViec;
          break;
        case 'trangThai':
          aVal = a.trangThai;
          bVal = b.trangThai;
          break;
        case 'ngayTao':
          aVal = new Date(a.ngayTao).getTime();
          bVal = new Date(b.ngayTao).getTime();
          break;
        case 'soLuotUngTuyen':
          aVal = a.soLuotUngTuyen;
          bVal = b.soLuotUngTuyen;
          break;
      }

      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [jobs, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const SortHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 text-xs font-semibold text-text-tertiary uppercase tracking-wider hover:text-text-secondary transition-colors"
    >
      {children}
      {sortField === field && (
        sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
      )}
    </button>
  );

  return (
    <>
      <GlassCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th className="px-4 py-3.5 text-left w-10">
                  <Checkbox
                    checked={jobs.length > 0 && selectedJobs.size === jobs.length}
                    onChange={(checked) => onSelectAll(checked)}
                    indeterminate={selectedJobs.size > 0 && selectedJobs.size < jobs.length}
                  />
                </th>
                <th className="px-4 py-3.5 text-left min-w-[280px]">
                  <SortHeader field="tieuDe">Tin tuyển dụng</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[160px]">
                  <SortHeader field="nhaTuyenDung.tenCongTy">Nhà tuyển dụng</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[120px] hidden xl:table-cell">
                  <SortHeader field="danhMuc">Ngành nghề</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[50px]">
                  <span className="text-xs font-semibold text-text-tertiary uppercase tracking-wider">BC</span>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[110px] hidden lg:table-cell">
                  <SortHeader field="loaiCongViec">Loại</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[100px] hidden md:table-cell">
                  <SortHeader field="trangThai">Trạng thái</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[80px] hidden sm:table-cell">
                  <SortHeader field="soLuotUngTuyen">Ứng tuyển</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[100px] hidden 2xl:table-cell">
                  <SortHeader field="ngayTao">Ngày đăng</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[120px]">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {sortedJobs.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <StarOff size={24} className="text-text-tertiary" />
                      </div>
                      <p className="text-text-secondary text-sm">Không tìm thấy tin tuyển dụng nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedJobs.map((job, index) => (
                  <AnimatePresence key={job.id} mode="wait">
                    <motion.tr
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.02 }}
                      className={`border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer ${
                        expandedRow === job.id ? 'bg-white/[0.03]' : ''
                      } ${job.isReported ? 'bg-red-500/5' : job.noiBat ? 'bg-purple-500/5' : ''}`}
                      onClick={() => setExpandedRow(expandedRow === job.id ? null : job.id)}
                    >
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedJobs.has(job.id)}
                          onChange={(checked) => onSelectJob(job.id, checked)}
                        />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-start gap-3">
                          {job.noiBat && (
                            <Star size={14} className="text-purple-400 flex-shrink-0 mt-1 fill-purple-400" />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-text-primary truncate max-w-[260px] leading-snug">
                              {job.tieuDe}
                            </p>
                            <div className="flex items-center gap-3 mt-1 flex-wrap">
                              <span className="flex items-center gap-1 text-xs text-text-tertiary">
                                <MapPin size={11} />
                                {job.tinhThanhPho}
                              </span>
                              <span className="flex items-center gap-1 text-xs text-text-tertiary">
                                <DollarSign size={11} />
                                {formatSalary(job.salary)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <Avatar name={job.nhaTuyenDung.tenCongTy} size="sm" />
                          <span className="text-sm text-text-secondary truncate max-w-[140px]">
                            {job.nhaTuyenDung.tenCongTy}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden xl:table-cell">
                        <Badge variant="neutral">{job.danhMuc}</Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        {job.isReported ? (
                          <Flag size={14} className="text-red-400" />
                        ) : job.noiBat ? (
                          <Star size={14} className="text-purple-400 fill-purple-400" />
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <span className="text-sm text-text-secondary">
                          {getJobTypeLabel(job.loaiCongViec)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <JobBadge variant={getJobBadgeVariant(job.trangThai)} dot>
                          {getJobBadgeLabel(job.trangThai)}
                        </JobBadge>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell">
                        <div className="flex items-center gap-1">
                          <Users size={13} className="text-text-tertiary" />
                          <span className="text-sm text-text-secondary">{job.soLuotUngTuyen}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden 2xl:table-cell">
                        <span className="text-sm text-text-secondary">{formatDateShort(job.ngayTao)}</span>
                      </td>
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onView(job)}
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-500/15 flex items-center justify-center text-text-secondary hover:text-blue-400 transition-all duration-200"
                            title="Xem chi tiết"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => onEdit(job)}
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-500/15 flex items-center justify-center text-text-secondary hover:text-emerald-400 transition-all duration-200"
                            title="Chỉnh sửa"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => onToggleFeature(job)}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                              job.noiBat
                                ? 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-400 hover:text-purple-300'
                                : 'bg-white/5 hover:bg-purple-500/15 text-text-secondary hover:text-purple-400'
                            }`}
                            title={job.noiBat ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}
                          >
                            <Star size={14} className={job.noiBat ? 'fill-purple-400' : ''} />
                          </button>
                          <button
                            onClick={() => onDelete(job)}
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/15 flex items-center justify-center text-text-secondary hover:text-red-400 transition-all duration-200"
                            title="Xóa"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>

                    {expandedRow === job.id && (
                      <motion.tr
                        key={`expand-${job.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-bg-surface-variant/50 border-b border-white/5"
                      >
                        <td colSpan={10} className="px-6 py-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            <InfoItem label="Yêu cầu kinh nghiệm" value={job.kinhNghiem} />
                            <InfoItem label="Địa chỉ" value={job.diaChi} />
                            <InfoItem label="Hạn nộp" value={formatDateShort(job.ngayHetHan)} />
                            <InfoItem label="Lượt xem" value={job.soLuotXem.toLocaleString()} />
                            <InfoItem label="Quận/Huyện" value={job.quanHuyen} />
                            <InfoItem label="Ngày cập nhật" value={formatDateShort(job.ngayCapNhat)} />
                            <div className="sm:col-span-2">
                              <InfoItem label="Tags" value={job.tags.join(', ')} />
                            </div>
                          </div>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-secondary">
                Hiển thị {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, totalItems)} của {totalItems}
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  onPageSizeChange(Number(e.target.value));
                  onPageChange(1);
                }}
                className="bg-bg-surface-variant border border-white/10 rounded-lg px-2 py-1.5 text-sm text-text-primary focus:outline-none"
              >
                <option value={10}>10 / trang</option>
                <option value={20}>20 / trang</option>
                <option value={50}>50 / trang</option>
              </select>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
              >
                <ChevronUp className="rotate-[-90deg]" size={16} />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let page = i + 1;
                if (totalPages > 5) {
                  if (currentPage > 3) {
                    page = currentPage - 2 + i;
                  }
                  if (currentPage > totalPages - 2) {
                    page = totalPages - 4 + i;
                  }
                }
                if (page < 1 || page > totalPages) return null;
                return (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              <button
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
              >
                <ChevronUp className="rotate-[90deg]" size={16} />
              </button>
            </div>
          </div>
        )}
      </GlassCard>
    </>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-lg p-3">
      <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-1">{label}</p>
      <p className="text-sm text-text-primary font-medium leading-snug">{value || '-'}</p>
    </div>
  );
}
