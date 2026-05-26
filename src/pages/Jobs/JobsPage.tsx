import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, Briefcase, AlertTriangle, CheckCircle, Flag } from 'lucide-react';

import GradientButton from '../../components/ui/GradientButton';
import Avatar from '../../components/ui/Avatar';

import JobsStats from '../../components/jobs/JobsStats';
import JobFilters from '../../components/jobs/JobFilters';
import JobTable from '../../components/jobs/JobTable';
import CreateJobModal from '../../components/jobs/CreateJobModal';
import JobDetailModal from '../../components/jobs/JobDetailModal';

import { mockJobs } from '../../data/mockJobs';
import type { Job, JobStatus } from '../../types';

type TabType = 'all' | 'dang_tuyen' | 'da_dong' | 'het_han' | 'cho_duyet' | 'reported';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterJobType, setFilterJobType] = useState('all');
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [selectedJobs, setSelectedJobs] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [detailJob, setDetailJob] = useState<Job | null>(null);
  const [editJob, setEditJob] = useState<Job | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Job | null>(null);
  const [bulkDeleteTarget, setBulkDeleteTarget] = useState(false);

  const tabs = [
    { id: 'all' as TabType, label: 'Tất cả', count: jobs.length, icon: Briefcase },
    { id: 'dang_tuyen' as TabType, label: 'Đang tuyển', count: jobs.filter(j => j.trangThai === 'dang_tuyen').length, icon: CheckCircle },
    { id: 'cho_duyet' as TabType, label: 'Chờ duyệt', count: jobs.filter(j => j.trangThai === 'cho_duyet').length, icon: AlertTriangle },
    { id: 'da_dong' as TabType, label: 'Đã đóng', count: jobs.filter(j => j.trangThai === 'da_dong').length, icon: X },
    { id: 'het_han' as TabType, label: 'Hết hạn', count: jobs.filter(j => j.trangThai === 'het_han').length, icon: X },
    { id: 'reported' as TabType, label: 'Đã báo cáo', count: jobs.filter(j => j.isReported).length, icon: Flag },
  ];

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch =
        !searchQuery ||
        job.tieuDe.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.nhaTuyenDung.tenCongTy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.danhMuc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTab =
        activeTab === 'all' ||
        job.trangThai === activeTab ||
        (activeTab === 'reported' && job.isReported);

      const matchesStatus =
        filterStatus === 'all' || job.trangThai === filterStatus;

      const matchesCategory =
        filterCategory === 'all' || job.danhMuc === filterCategory;

      const matchesJobType =
        filterJobType === 'all' || job.loaiCongViec === filterJobType;

      return matchesSearch && matchesTab && matchesStatus && matchesCategory && matchesJobType;
    });
  }, [jobs, searchQuery, activeTab, filterStatus, filterCategory, filterJobType]);

  const totalPages = Math.ceil(filteredJobs.length / pageSize);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedJobs(new Set(filteredJobs.map(j => j.id)));
    } else {
      setSelectedJobs(new Set());
    }
  };

  const handleSelectJob = (id: string, checked: boolean) => {
    const newSet = new Set(selectedJobs);
    if (checked) {
      newSet.add(id);
    } else {
      newSet.delete(id);
    }
    setSelectedJobs(newSet);
  };

  const handleDelete = (job: Job) => {
    setDeleteTarget(job);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      setJobs(prev => prev.filter(j => j.id !== deleteTarget.id));
      setSelectedJobs(prev => {
        const n = new Set(prev);
        n.delete(deleteTarget.id);
        return n;
      });
      setDeleteTarget(null);
    }
  };

  const handleBulkDelete = () => {
    setBulkDeleteTarget(true);
  };

  const confirmBulkDelete = () => {
    setJobs(prev => prev.filter(j => !selectedJobs.has(j.id)));
    setSelectedJobs(new Set());
    setBulkDeleteTarget(false);
  };

  const handleSaveJob = (jobData: Partial<Job> & { isDraft: boolean }) => {
    if (editJob) {
      setJobs(prev =>
        prev.map(j =>
          j.id === editJob.id
            ? {
                ...j,
                ...jobData,
                ngayCapNhat: new Date().toISOString(),
              }
            : j
        )
      );
    } else {
      const newJob: Job = {
        id: `JOB${String(jobs.length + 1).padStart(3, '0')}`,
        tieuDe: jobData.tieuDe || '',
        moTa: jobData.moTa || '',
        yeuCau: jobData.yeuCau || '',
        quyenLoi: jobData.quyenLoi || '',
        salary: jobData.salary || { min: 0, max: 0, type: 'range', currency: 'VND' },
        loaiCongViec: jobData.loaiCongViec || 'full_time',
        kinhNghiem: jobData.kinhNghiem || '',
        tinhThanhPho: jobData.tinhThanhPho || '',
        quanHuyen: jobData.quanHuyen || '',
        diaChi: jobData.diaChi || '',
        danhMuc: jobData.danhMuc || 'IT',
        tags: jobData.tags || [],
        nhaTuyenDung: {
          id: 'USR003',
          hoVaTen: 'Lê Hoàng Nam',
          email: 'tuyendung@techvietnam.com',
          tenCongTy: 'Công ty TNHH TechViệt Nam',
          diaChiCongTy: 'Tầng 15, Tòa nhà Landmark 72, Nam Từ Liêm, Hà Nội',
          linhVucHoatDong: 'Công nghệ Phần mềm',
        },
        trangThai: jobData.trangThai || 'cho_duyet',
        noiBat: false,
        isReported: false,
        ngayTao: new Date().toISOString(),
        ngayCapNhat: new Date().toISOString(),
        ngayHetHan: jobData.ngayHetHan || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        soLuotXem: 0,
        soLuotUngTuyen: 0,
      };
      setJobs(prev => [newJob, ...prev]);
    }
    setEditJob(null);
  };

  const handleApprove = (job: Job) => {
    setJobs(prev =>
      prev.map(j =>
        j.id === job.id ? { ...j, trangThai: 'dang_tuyen' as JobStatus, isReported: false } : j
      )
    );
  };

  const handleReject = (job: Job) => {
    setJobs(prev => prev.filter(j => j.id !== job.id));
  };

  const handleToggleFeature = (job: Job) => {
    setJobs(prev =>
      prev.map(j =>
        j.id === job.id ? { ...j, noiBat: !j.noiBat } : j
      )
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilterStatus('all');
    setFilterCategory('all');
    setFilterJobType('all');
    setCurrentPage(1);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSelectedJobs(new Set());
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Quản lý tin tuyển dụng</h1>
          <p className="text-text-secondary mt-1 text-sm">
            Quản lý, duyệt và theo dõi các tin tuyển dụng trên nền tảng.
          </p>
        </div>
        <GradientButton
          onClick={() => { setEditJob(null); setCreateOpen(true); }}
          icon={<Plus size={18} />}
          className="shadow-lg shadow-purple-500/20"
        >
          Tạo tin tuyển dụng
        </GradientButton>
      </motion.div>

      {/* Stats */}
      <JobsStats />

      {/* Filters */}
      <JobFilters
        searchQuery={searchQuery}
        onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
        filterStatus={filterStatus}
        onStatusChange={(v) => { setFilterStatus(v); setCurrentPage(1); }}
        filterCategory={filterCategory}
        onCategoryChange={(v) => { setFilterCategory(v); setCurrentPage(1); }}
        filterJobType={filterJobType}
        onJobTypeChange={(v) => { setFilterJobType(v); setCurrentPage(1); }}
        onClearFilters={handleClearFilters}
      />

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-500/10 text-text-primary border border-purple-500/30'
                  : 'bg-white/5 text-text-secondary hover:bg-white/10 border border-transparent'
              }`}
            >
              <Icon size={16} className={activeTab === tab.id ? 'text-purple-400' : ''} />
              {tab.label}
              <span
                className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                  activeTab === tab.id
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-white/10 text-text-tertiary'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bulk Actions */}
      <AnimatePresence>
        {selectedJobs.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20"
          >
            <span className="text-sm text-purple-300 font-medium">
              Đã chọn {selectedJobs.size} tin tuyển dụng
            </span>
            <div className="flex gap-2 ml-auto">
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 text-sm transition-all duration-200"
              >
                <Trash2 size={14} />
                Xóa đã chọn
              </button>
              <button
                onClick={() => setSelectedJobs(new Set())}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary text-sm transition-all duration-200"
              >
                <X size={14} />
                Bỏ chọn
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <JobTable
        jobs={filteredJobs}
        selectedJobs={selectedJobs}
        onSelectJob={handleSelectJob}
        onSelectAll={handleSelectAll}
        onView={(job) => setDetailJob(job)}
        onEdit={(job) => { setEditJob(job); setCreateOpen(true); }}
        onDelete={handleDelete}
        onToggleFeature={handleToggleFeature}
        currentPage={currentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        totalItems={filteredJobs.length}
      />

      {/* Create/Edit Modal */}
      <CreateJobModal
        isOpen={createOpen}
        onClose={() => { setCreateOpen(false); setEditJob(null); }}
        onSave={handleSaveJob}
        editJob={editJob}
      />

      {/* Detail Modal */}
      <JobDetailModal
        job={detailJob}
        onClose={() => setDetailJob(null)}
        onApprove={handleApprove}
        onReject={handleReject}
        onToggleFeature={handleToggleFeature}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setDeleteTarget(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md glass-card p-6"
            >
              <div className="flex items-center gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <Trash2 size={20} className="text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Xác nhận xóa tin tuyển dụng</p>
                  <p className="text-xs text-text-secondary mt-0.5">Hành động này không thể hoàn tác</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl mb-5">
                <Avatar name={deleteTarget.nhaTuyenDung.tenCongTy} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate">{deleteTarget.tieuDe}</p>
                  <p className="text-xs text-text-tertiary truncate">{deleteTarget.nhaTuyenDung.tenCongTy}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <GradientButton variant="glass" onClick={() => setDeleteTarget(null)} className="flex-1">
                  Hủy
                </GradientButton>
                <GradientButton variant="danger" onClick={confirmDelete} className="flex-1">
                  Xóa tin
                </GradientButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bulk Delete Confirmation Modal */}
      <AnimatePresence>
        {bulkDeleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setBulkDeleteTarget(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md glass-card p-6"
            >
              <div className="flex items-center gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20 mb-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <Trash2 size={20} className="text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Xóa {selectedJobs.size} tin tuyển dụng</p>
                  <p className="text-xs text-text-secondary mt-0.5">Hành động này không thể hoàn tác</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-5">
                Bạn có chắc chắn muốn xóa <span className="font-semibold text-text-primary">{selectedJobs.size} tin tuyển dụng</span> đã chọn không?
              </p>
              <div className="flex gap-3">
                <GradientButton variant="glass" onClick={() => setBulkDeleteTarget(false)} className="flex-1">
                  Hủy
                </GradientButton>
                <GradientButton variant="danger" onClick={confirmBulkDelete} className="flex-1">
                  Xóa tất cả
                </GradientButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
