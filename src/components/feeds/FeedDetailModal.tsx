import { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Clock,
  Star,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Image,
  Tag,
  CheckCircle,
  XCircle,
  Flag,
} from 'lucide-react';
import Modal from '../ui/Modal';
import Avatar from '../ui/Avatar';
import GradientButton from '../ui/GradientButton';
import type { Post, PostType } from '../../types';

interface FeedDetailModalProps {
  post: Post | null;
  onClose: () => void;
  onApprove: (post: Post) => void;
  onReject: (post: Post) => void;
  onToggleFeature: (post: Post) => void;
  onToggleHide: (post: Post) => void;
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

function getRoleLabel(role: 'sinh_vien' | 'nha_tuyen_dung' | 'khach'): string {
  switch (role) {
    case 'sinh_vien': return 'Sinh viên';
    case 'nha_tuyen_dung': return 'Nhà tuyển dụng';
    case 'khach': return 'Khách';
  }
}

export default function FeedDetailModal({
  post,
  onClose,
  onApprove,
  onReject,
  onToggleFeature,
  onToggleHide,
}: FeedDetailModalProps) {
  const [actionLoading, setActionLoading] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);

  if (!post) return null;

  const handleAction = (action: () => void) => {
    setActionLoading(true);
    setTimeout(() => {
      action();
      setActionLoading(false);
      onClose();
    }, 1000);
  };

  const typeColor = getTypeBadgeColor(post.type);
  const visibleComments = showAllComments ? post.comments : post.comments.slice(0, 5);

  return (
    <Modal
      isOpen={!!post}
      onClose={onClose}
      title="Chi tiết bài viết"
      size="xl"
    >
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Avatar name={post.authorName} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-text-primary leading-tight">{post.authorName}</h3>
              {post.authorRole && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-text-secondary text-xs">
                  {post.authorRole}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold border ${typeColor.bg}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${typeColor.dot}`} />
                {getTypeLabel(post.type)}
              </span>
              {post.isReported && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/15 text-red-400 text-xs font-medium border border-red-500/20">
                  <Flag size={11} />
                  Đã báo cáo
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Heart size={16} className="text-pink-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-text-primary">{post.likeCount.toLocaleString()}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Lượt thích</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <MessageCircle size={16} className="text-blue-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-text-primary">{post.commentCount}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Bình luận</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Image size={16} className="text-purple-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-text-primary">{post.images.length}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Hình ảnh</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <Clock size={16} className="text-amber-400 mx-auto mb-1" />
            <p className="text-sm font-bold text-text-primary">{formatDate(post.createdAt).split(',')[0]}</p>
            <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Ngày đăng</p>
          </div>
        </div>

        {/* Full Content */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <h4 className="text-sm font-semibold text-text-primary mb-2">Nội dung bài viết</h4>
          <div className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
            {post.content}
          </div>
        </div>

        {/* Images */}
        {post.images.length > 0 && (
          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
            <h4 className="text-sm font-semibold text-text-primary mb-3">Hình ảnh ({post.images.length})</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {post.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Hình ảnh ${i + 1}`}
                  className="w-full h-36 object-cover rounded-xl border border-white/10"
                />
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {post.skillTags.length > 0 && (
          <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Tag size={15} className="text-purple-400" />
            </div>
            <div className="flex-1">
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
          </div>
        )}

        {/* Comments */}
        {post.comments.length > 0 && (
          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-text-primary">
                Bình luận ({post.comments.length})
              </h4>
              {post.comments.length > 5 && (
                <button
                  onClick={() => setShowAllComments(!showAllComments)}
                  className="text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors"
                >
                  {showAllComments ? 'Thu gọn' : `Xem tất cả (${post.comments.length})`}
                </button>
              )}
            </div>
            <div className="space-y-3">
              {visibleComments.map((comment) => (
                <div key={comment.id} className="bg-white/5 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar name={comment.authorName} size="xs" />
                    <span className="text-sm font-medium text-text-primary">{comment.authorName}</span>
                    <span className="text-xs text-text-tertiary ml-auto">
                      {formatDate(comment.createdAt).split(',')[0]}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed pl-7">{comment.content}</p>
                  <div className="flex items-center gap-1 mt-2 pl-7">
                    <Heart size={12} className="text-pink-400" />
                    <span className="text-xs text-text-tertiary">{comment.likeCount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Author Info */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Thông tin tác giả</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <Mail size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Email</p>
                <p className="text-sm text-text-primary font-medium truncate">{post.authorEmail}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <Phone size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Điện thoại</p>
                <p className="text-sm text-text-primary font-medium truncate">{post.authorPhone}</p>
              </div>
            </div>
            <div className="sm:col-span-2 flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <User size={15} className="text-purple-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-text-tertiary uppercase tracking-wide">Vai trò người dùng</p>
                <p className="text-sm text-text-primary font-medium">
                  {getRoleLabel(post.authorUserRole)}
                  {post.authorRole && ` - ${post.authorRole}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2 sticky bottom-0 bg-bg-card pb-1">
          <GradientButton
            variant="glass"
            onClick={() => onClose()}
            className="flex-1"
          >
            Đóng
          </GradientButton>
          {post.isReported && (
            <>
              <GradientButton
                variant="danger"
                onClick={() => handleAction(() => onReject(post))}
                loading={actionLoading}
                icon={<XCircle size={16} />}
                className="flex-1"
              >
                Từ chối
              </GradientButton>
              <GradientButton
                variant="success"
                onClick={() => handleAction(() => onApprove(post))}
                loading={actionLoading}
                icon={<CheckCircle size={16} />}
                className="flex-1"
              >
                Duyệt bài
              </GradientButton>
            </>
          )}
          <GradientButton
            variant="glass"
            onClick={() => handleAction(() => onToggleHide(post))}
            loading={actionLoading}
            icon={post.isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
            className="flex-1"
          >
            {post.isHidden ? 'Hiện bài' : 'Ẩn bài'}
          </GradientButton>
          <GradientButton
            variant="glass"
            onClick={() => handleAction(() => onToggleFeature(post))}
            loading={actionLoading}
            icon={<Star size={16} className={post.isBookmarked ? 'fill-yellow-400 text-yellow-400' : ''} />}
            className="flex-1"
          >
            {post.isBookmarked ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}
