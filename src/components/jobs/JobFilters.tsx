import GlassCard from '../ui/GlassCard';
import TextField from '../ui/TextField';
import SelectField from '../ui/SelectField';
import { X, SlidersHorizontal } from 'lucide-react';
import { jobCategories } from '../../data/mockJobs';

interface JobFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterStatus: string;
  onStatusChange: (value: string) => void;
  filterCategory: string;
  onCategoryChange: (value: string) => void;
  filterJobType: string;
  onJobTypeChange: (value: string) => void;
  onClearFilters: () => void;
}

const statusOptions = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'dang_tuyen', label: 'Đang tuyển' },
  { value: 'da_dong', label: 'Đã đóng' },
  { value: 'het_han', label: 'Hết hạn' },
  { value: 'cho_duyet', label: 'Chờ duyệt' },
];

const jobTypeOptions = [
  { value: 'all', label: 'Tất cả loại công việc' },
  { value: 'full_time', label: 'Toàn thời gian' },
  { value: 'part_time', label: 'Bán thời gian' },
  { value: 'internship', label: 'Thực tập' },
  { value: 'remote', label: 'Từ xa' },
  { value: 'contract', label: 'Hợp đồng' },
];

const categoryOptions = [
  { value: 'all', label: 'Tất cả ngành nghề' },
  ...jobCategories.map(c => ({ value: c.id, label: c.ten })),
];

export default function JobFilters({
  searchQuery,
  onSearchChange,
  filterStatus,
  onStatusChange,
  filterCategory,
  onCategoryChange,
  filterJobType,
  onJobTypeChange,
  onClearFilters,
}: JobFiltersProps) {
  const hasActiveFilters =
    searchQuery || filterStatus !== 'all' || filterCategory !== 'all' || filterJobType !== 'all';

  return (
    <GlassCard padding="md">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        <div className="flex-1 w-full">
          <TextField
            placeholder="Tìm kiếm theo tiêu đề, tên công ty, danh mục..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            showSearchIcon
            className="max-w-lg"
          />
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-text-tertiary" />
            <SelectField
              options={statusOptions}
              value={filterStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="min-w-[160px]"
            />
          </div>
          <SelectField
            options={categoryOptions}
            value={filterCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="min-w-[180px]"
          />
          <SelectField
            options={jobTypeOptions}
            value={filterJobType}
            onChange={(e) => onJobTypeChange(e.target.value)}
            className="min-w-[180px]"
          />
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary text-sm transition-all duration-200"
            >
              <X size={14} />
              Xóa lọc
            </button>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
