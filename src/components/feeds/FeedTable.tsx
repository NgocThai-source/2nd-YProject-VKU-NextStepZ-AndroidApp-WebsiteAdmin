import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  Edit3,
  Trash2,
  EyeOff,
  Heart,
  MessageCircle,
  Image,
  Flag,
  StarOff,
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Avatar from '../ui/Avatar';
import Checkbox from '../ui/Checkbox';
import type { Post, PostType } from '../../types';

interface FeedTableProps {
  posts: Post[];
  selectedPosts: Set<string>;
  onSelectPost: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onView: (post: Post) => void;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
  onToggleHide?: (post: Post) => void;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  totalItems: number;
}

type SortField = 'authorName' | 'type' | 'likeCount' | 'commentCount' | 'createdAt';
type SortDir = 'asc' | 'desc';

function formatDateShort(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN');
}

function getTypeBadgeColor(type: PostType): { bg: string; text: string; dot: string } {
  switch (type) {
    case 'Article':
      return { bg: 'bg-purple-500/15 text-purple-400 border-purple-500/20', text: 'text-purple-400', dot: 'bg-purple-400' };
    case 'Job':
      return { bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-400' };
    case 'Tips':
      return { bg: 'bg-amber-500/15 text-amber-400 border-amber-500/20', text: 'text-amber-400', dot: 'bg-amber-400' };
    case 'Story':
      return { bg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20', text: 'text-cyan-400', dot: 'bg-cyan-400' };
  }
}

function getTypeLabel(type: PostType): string {
  switch (type) {
    case 'Article': return 'Bài viết';
    case 'Job': return 'Việc làm';
    case 'Tips': return 'Mẹo nghề';
    case 'Story': return 'Chia sẻ';
  }
}

function getRoleBadgeColor(role: 'sinh_vien' | 'nha_tuyen_dung' | 'khach'): { bg: string; text: string } {
  switch (role) {
    case 'sinh_vien': return { bg: 'bg-blue-500/15 text-blue-400 border-blue-500/20', text: 'text-blue-400' };
    case 'nha_tuyen_dung': return { bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20', text: 'text-emerald-400' };
    case 'khach': return { bg: 'bg-amber-500/15 text-amber-400 border-amber-500/20', text: 'text-amber-400' };
  }
}

function getRoleLabel(role: 'sinh_vien' | 'nha_tuyen_dung' | 'khach'): string {
  switch (role) {
    case 'sinh_vien': return 'Sinh viên';
    case 'nha_tuyen_dung': return 'Nhà tuyển dụng';
    case 'khach': return 'Khách';
  }
}

export default function FeedTable({
  posts,
  selectedPosts,
  onSelectPost,
  onSelectAll,
  onView,
  onEdit,
  onDelete,
  onToggleHide,
  currentPage,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  totalItems,
}: FeedTableProps) {
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';

      switch (sortField) {
        case 'authorName':
          aVal = a.authorName.toLowerCase();
          bVal = b.authorName.toLowerCase();
          break;
        case 'type':
          aVal = a.type;
          bVal = b.type;
          break;
        case 'likeCount':
          aVal = a.likeCount;
          bVal = b.likeCount;
          break;
        case 'commentCount':
          aVal = a.commentCount;
          bVal = b.commentCount;
          break;
        case 'createdAt':
          aVal = new Date(a.createdAt).getTime();
          bVal = new Date(b.createdAt).getTime();
          break;
      }

      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [posts, sortField, sortDir]);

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
                    checked={posts.length > 0 && selectedPosts.size === posts.length}
                    onChange={(checked) => onSelectAll(checked)}
                    indeterminate={selectedPosts.size > 0 && selectedPosts.size < posts.length}
                  />
                </th>
                <th className="px-4 py-3.5 text-left min-w-[280px]">
                  <SortHeader field="authorName">Tác giả</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[100px]">
                  <SortHeader field="type">Loại</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[80px] hidden sm:table-cell">
                  <SortHeader field="likeCount">Thích</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[90px] hidden md:table-cell">
                  <SortHeader field="commentCount">Bình luận</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[100px] hidden lg:table-cell">
                  <SortHeader field="createdAt">Ngày đăng</SortHeader>
                </th>
                <th className="px-4 py-3.5 text-left min-w-[120px]">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {sortedPosts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <StarOff size={24} className="text-text-tertiary" />
                      </div>
                      <p className="text-text-secondary text-sm">Không tìm thấy bài viết nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedPosts.map((post, index) => {
                  const typeColor = getTypeBadgeColor(post.type);
                  const roleColor = getRoleBadgeColor(post.authorUserRole);
                  const contentPreview = post.content.length > 80
                    ? post.content.substring(0, 80) + '...'
                    : post.content;

                  return (
                    <AnimatePresence key={post.id} mode="wait">
                      <motion.tr
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.02 }}
                        className={`border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer ${
                          expandedRow === post.id ? 'bg-white/[0.03]' : ''
                        } ${post.isReported ? 'bg-red-500/5' : ''} ${post.isHidden ? 'opacity-50' : ''}`}
                        onClick={() => setExpandedRow(expandedRow === post.id ? null : post.id)}
                      >
                        <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <Checkbox
                            checked={selectedPosts.has(post.id)}
                            onChange={(checked) => onSelectPost(post.id, checked)}
                          />
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-start gap-3">
                            {post.isReported && (
                              <Flag size={14} className="text-red-400 flex-shrink-0 mt-1" />
                            )}
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Avatar name={post.authorName} size="sm" />
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-text-primary truncate max-w-[220px]">
                                    {post.authorName}
                                  </p>
                                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${roleColor.bg}`}>
                                    {getRoleLabel(post.authorUserRole)}
                                  </span>
                                </div>
                              </div>
                              <p className="text-xs text-text-tertiary mt-1 leading-snug max-w-[240px]">
                                {contentPreview}
                              </p>
                              {post.images.length > 0 && (
                                <div className="flex items-center gap-1 mt-1">
                                  <Image size={11} className="text-text-tertiary" />
                                  <span className="text-[11px] text-text-tertiary">
                                    {post.images.length} ảnh
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold border ${typeColor.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${typeColor.dot}`} />
                            {getTypeLabel(post.type)}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 hidden sm:table-cell">
                          <div className="flex items-center gap-1">
                            <Heart size={13} className="text-pink-400" />
                            <span className="text-sm text-text-secondary">{post.likeCount.toLocaleString()}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 hidden md:table-cell">
                          <div className="flex items-center gap-1">
                            <MessageCircle size={13} className="text-blue-400" />
                            <span className="text-sm text-text-secondary">{post.commentCount}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 hidden lg:table-cell">
                          <span className="text-sm text-text-secondary">{formatDateShort(post.createdAt)}</span>
                        </td>
                        <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => onView(post)}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-500/15 flex items-center justify-center text-text-secondary hover:text-blue-400 transition-all duration-200"
                              title="Xem chi tiết"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              onClick={() => onEdit(post)}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-500/15 flex items-center justify-center text-text-secondary hover:text-emerald-400 transition-all duration-200"
                              title="Chỉnh sửa"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => onDelete(post)}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/15 flex items-center justify-center text-text-secondary hover:text-red-400 transition-all duration-200"
                              title="Xóa"
                            >
                              <Trash2 size={14} />
                            </button>
                            <button
                              onClick={() => onToggleHide && onToggleHide(post)}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                                post.isHidden
                                  ? 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-400 hover:text-purple-300'
                                  : 'bg-white/5 hover:bg-purple-500/15 text-text-secondary hover:text-purple-400'
                              }`}
                              title={post.isHidden ? 'Hiện bài' : 'Ẩn bài'}
                            >
                              {post.isHidden ? <Eye size={14} /> : <EyeOff size={14} />}
                            </button>
                          </div>
                        </td>
                      </motion.tr>

                      {expandedRow === post.id && (
                        <motion.tr
                          key={`expand-${post.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="bg-bg-surface-variant/50 border-b border-white/5"
                        >
                          <td colSpan={7} className="px-6 py-4">
                            <div className="space-y-3">
                              {/* Full content */}
                              <div className="bg-white/5 rounded-xl p-4">
                                <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-2">Nội dung đầy đủ</p>
                                <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                                  {post.content}
                                </p>
                              </div>

                              {/* Images */}
                              {post.images.length > 0 && (
                                <div className="bg-white/5 rounded-xl p-4">
                                  <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-2">Hình ảnh ({post.images.length})</p>
                                  <div className="flex gap-2 flex-wrap">
                                    {post.images.map((img, i) => (
                                      <img
                                        key={i}
                                        src={img}
                                        alt={`Image ${i + 1}`}
                                        className="w-32 h-20 object-cover rounded-lg border border-white/10"
                                      />
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Skill tags */}
                              {post.skillTags.length > 0 && (
                                <div className="bg-white/5 rounded-xl p-4">
                                  <p className="text-[11px] text-text-tertiary uppercase tracking-wide mb-2">Tags</p>
                                  <div className="flex flex-wrap gap-2">
                                    {post.skillTags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="px-2.5 py-1 rounded-md bg-white/5 text-text-secondary text-xs border border-white/10"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Report info */}
                              {post.isReported && (
                                <div className="bg-red-500/5 rounded-xl p-4 border border-red-500/20">
                                  <p className="text-[11px] text-red-400 uppercase tracking-wide mb-1">Bài viết đã bị báo cáo</p>
                                  <p className="text-xs text-red-300/70">Bài viết này đã được người dùng báo cáo và đang chờ kiểm duyệt.</p>
                                </div>
                              )}

                              {/* Author info */}
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <InfoItem label="Email" value={post.authorEmail} />
                                <InfoItem label="Điện thoại" value={post.authorPhone} />
                                <InfoItem label="Vai trò" value={post.authorRole || '-'} />
                              </div>
                            </div>
                          </td>
                        </motion.tr>
                      )}
                    </AnimatePresence>
                  );
                })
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
