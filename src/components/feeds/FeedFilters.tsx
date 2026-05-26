import GlassCard from '../ui/GlassCard';
import TextField from '../ui/TextField';
import SelectField from '../ui/SelectField';
import { X, SlidersHorizontal } from 'lucide-react';

interface FeedFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterType: string;
  onTypeChange: (value: string) => void;
  filterStatus: string;
  onStatusChange: (value: string) => void;
  filterSort: string;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
}

const typeOptions = [
  { value: 'all', label: 'Tất cả loại bài viết' },
  { value: 'Article', label: 'Bài viết' },
  { value: 'Job', label: 'Việc làm' },
  { value: 'Tips', label: 'Mẹo nghề' },
  { value: 'Story', label: 'Chia sẻ' },
];

const statusOptions = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'active', label: 'Đang hoạt động' },
  { value: 'pending', label: 'Chờ duyệt' },
  { value: 'reported', label: 'Đã báo cáo' },
];

const sortOptions = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'oldest', label: 'Cũ nhất' },
  { value: 'most_liked', label: 'Lượt thích cao nhất' },
  { value: 'most_commented', label: 'Bình luận nhiều nhất' },
];

export default function FeedFilters({
  searchQuery,
  onSearchChange,
  filterType,
  onTypeChange,
  filterStatus,
  onStatusChange,
  filterSort,
  onSortChange,
  onClearFilters,
}: FeedFiltersProps) {
  const hasActiveFilters =
    searchQuery || filterType !== 'all' || filterStatus !== 'all' || filterSort !== 'newest';

  return (
    <GlassCard padding="md">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        <div className="flex-1 w-full">
          <TextField
            placeholder="Tìm kiếm theo tiêu đề, tên tác giả, tags..."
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
              options={typeOptions}
              value={filterType}
              onChange={(e) => onTypeChange(e.target.value)}
              className="min-w-[160px]"
            />
          </div>
          <SelectField
            options={statusOptions}
            value={filterStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="min-w-[160px]"
          />
          <SelectField
            options={sortOptions}
            value={filterSort}
            onChange={(e) => onSortChange(e.target.value)}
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
