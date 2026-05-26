import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, FileText, CheckCircle, Clock, AlertTriangle, EyeOff } from 'lucide-react';
import GradientButton from '../../components/ui/GradientButton';
import Avatar from '../../components/ui/Avatar';

import FeedsStats from '../../components/feeds/FeedsStats';
import FeedFilters from '../../components/feeds/FeedFilters';
import FeedTable from '../../components/feeds/FeedTable';
import CreateFeedModal from '../../components/feeds/CreateFeedModal';
import FeedDetailModal from '../../components/feeds/FeedDetailModal';

import { mockPosts } from '../../data/mockFeeds';
import type { Post } from '../../types';

type TabType = 'all' | 'active' | 'pending' | 'reported' | 'hidden';

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSort, setFilterSort] = useState('newest');
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [selectedPosts, setSelectedPosts] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [detailPost, setDetailPost] = useState<Post | null>(null);
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null);
  const [bulkDeleteTarget, setBulkDeleteTarget] = useState(false);

  const tabs = [
    { id: 'all' as TabType, label: 'Tất cả', count: posts.length, icon: FileText },
    { id: 'active' as TabType, label: 'Đang hoạt động', count: posts.filter(p => !p.isReported && !p.isHidden).length, icon: CheckCircle },
    { id: 'pending' as TabType, label: 'Chờ duyệt', count: posts.filter(p => p.type === 'Job' && !p.isReported).length, icon: Clock },
    { id: 'reported' as TabType, label: 'Đã báo cáo', count: posts.filter(p => p.isReported).length, icon: AlertTriangle },
    { id: 'hidden' as TabType, label: 'Đã ẩn', count: posts.filter(p => p.isHidden).length, icon: EyeOff },
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch =
        !searchQuery ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.skillTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'active' && !post.isReported && !post.isHidden) ||
        (activeTab === 'pending' && post.type === 'Job' && !post.isReported) ||
        (activeTab === 'reported' && post.isReported) ||
        (activeTab === 'hidden' && post.isHidden);

      const matchesType =
        filterType === 'all' || post.type === filterType;

      const matchesStatus =
        filterStatus === 'all' ||
        (filterStatus === 'active' && !post.isReported) ||
        (filterStatus === 'pending' && !post.isReported) ||
        (filterStatus === 'reported' && post.isReported);

      return matchesSearch && matchesTab && matchesType && matchesStatus;
    });
  }, [posts, searchQuery, activeTab, filterType, filterStatus]);

  const sortedPosts = useMemo(() => {
    const sorted = [...filteredPosts];
    switch (filterSort) {
      case 'oldest':
        sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'most_liked':
        sorted.sort((a, b) => b.likeCount - a.likeCount);
        break;
      case 'most_commented':
        sorted.sort((a, b) => b.commentCount - a.commentCount);
        break;
      default: // newest
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return sorted;
  }, [filteredPosts, filterSort]);

  const totalPages = Math.ceil(sortedPosts.length / pageSize);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedPosts(new Set(sortedPosts.map(p => p.id)));
    } else {
      setSelectedPosts(new Set());
    }
  };

  const handleSelectPost = (id: string, checked: boolean) => {
    const newSet = new Set(selectedPosts);
    if (checked) {
      newSet.add(id);
    } else {
      newSet.delete(id);
    }
    setSelectedPosts(newSet);
  };

  const handleDelete = (post: Post) => {
    setDeleteTarget(post);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      setPosts(prev => prev.filter(p => p.id !== deleteTarget.id));
      setSelectedPosts(prev => {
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
    setPosts(prev => prev.filter(p => !selectedPosts.has(p.id)));
    setSelectedPosts(new Set());
    setBulkDeleteTarget(false);
  };

  const handleSavePost = (postData: Partial<Post> & { isDraft: boolean }) => {
    if (editPost) {
      setPosts(prev =>
        prev.map(p =>
          p.id === editPost.id
            ? {
                ...p,
                type: postData.type ?? p.type,
                content: postData.content ?? p.content,
                skillTags: postData.skillTags ?? p.skillTags,
                authorName: postData.authorName ?? p.authorName,
                authorEmail: postData.authorEmail ?? p.authorEmail,
                authorPhone: postData.authorPhone ?? p.authorPhone,
                authorRole: postData.authorRole ?? p.authorRole,
                authorUserRole: postData.authorUserRole ?? p.authorUserRole,
              }
            : p
        )
      );
    } else {
      const newPost: Post = {
        id: `post_${String(posts.length + 1).padStart(2, '0')}`,
        authorId: `USR${String(posts.length + 1).padStart(3, '0')}`,
        authorName: postData.authorName || '',
        authorAvatar: null,
        authorRole: postData.authorRole || null,
        authorEmail: postData.authorEmail || '',
        authorPhone: postData.authorPhone || '',
        authorUserRole: postData.authorUserRole || 'sinh_vien',
        type: postData.type || 'Article',
        content: postData.content || '',
        images: [],
        skillTags: postData.skillTags || [],
        likeCount: 0,
        commentCount: 0,
        isLiked: false,
        isBookmarked: false,
        isReported: false,
        isHidden: false,
        createdAt: new Date().toISOString(),
        comments: [],
      };
      setPosts(prev => [newPost, ...prev]);
    }
    setEditPost(null);
  };

  const handleApprove = (post: Post) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id ? { ...p, isReported: false } : p
      )
    );
  };

  const handleReject = (post: Post) => {
    setPosts(prev => prev.filter(p => p.id !== post.id));
  };

  const handleToggleFeature = (post: Post) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id ? { ...p, isBookmarked: !p.isBookmarked } : p
      )
    );
  };

  const handleToggleHide = (post: Post) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id ? { ...p, isHidden: !p.isHidden } : p
      )
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterStatus('all');
    setFilterSort('newest');
    setCurrentPage(1);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSelectedPosts(new Set());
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
          <h1 className="text-2xl font-bold text-text-primary">Quản lý bài viết</h1>
          <p className="text-text-secondary mt-1 text-sm">
            Quản lý, duyệt và theo dõi các bài viết trên nền tảng NextStepZ.
          </p>
        </div>
        <GradientButton
          onClick={() => { setEditPost(null); setCreateOpen(true); }}
          icon={<Plus size={18} />}
          className="shadow-lg shadow-purple-500/20"
        >
          Tạo bài viết
        </GradientButton>
      </motion.div>

      {/* Stats */}
      <FeedsStats />

      {/* Filters */}
      <FeedFilters
        searchQuery={searchQuery}
        onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
        filterType={filterType}
        onTypeChange={(v) => { setFilterType(v); setCurrentPage(1); }}
        filterStatus={filterStatus}
        onStatusChange={(v) => { setFilterStatus(v); setCurrentPage(1); }}
        filterSort={filterSort}
        onSortChange={(v) => { setFilterSort(v); setCurrentPage(1); }}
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
        {selectedPosts.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20"
          >
            <span className="text-sm text-purple-300 font-medium">
              Đã chọn {selectedPosts.size} bài viết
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
                onClick={() => setSelectedPosts(new Set())}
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
      <FeedTable
        posts={sortedPosts}
        selectedPosts={selectedPosts}
        onSelectPost={handleSelectPost}
        onSelectAll={handleSelectAll}
        onView={(post) => setDetailPost(post)}
        onEdit={(post) => { setEditPost(post); setCreateOpen(true); }}
        onDelete={handleDelete}
        onToggleHide={handleToggleHide}
        currentPage={currentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        totalItems={sortedPosts.length}
      />

      {/* Create/Edit Modal */}
      <CreateFeedModal
        isOpen={createOpen}
        onClose={() => { setCreateOpen(false); setEditPost(null); }}
        onSave={handleSavePost}
        editPost={editPost}
      />

      {/* Detail Modal */}
      <FeedDetailModal
        post={detailPost}
        onClose={() => setDetailPost(null)}
        onApprove={handleApprove}
        onReject={handleReject}
        onToggleFeature={handleToggleFeature}
        onToggleHide={handleToggleHide}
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
                  <p className="text-sm font-semibold text-text-primary">Xác nhận xóa bài viết</p>
                  <p className="text-xs text-text-secondary mt-0.5">Hành động này không thể hoàn tác</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl mb-5">
                <Avatar name={deleteTarget.authorName} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate">{deleteTarget.authorName}</p>
                  <p className="text-xs text-text-tertiary truncate max-w-[200px]">
                    {deleteTarget.content.substring(0, 60)}...
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <GradientButton variant="glass" onClick={() => setDeleteTarget(null)} className="flex-1">
                  Hủy
                </GradientButton>
                <GradientButton variant="danger" onClick={confirmDelete} className="flex-1">
                  Xóa bài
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
                  <p className="text-sm font-semibold text-text-primary">Xóa {selectedPosts.size} bài viết</p>
                  <p className="text-xs text-text-secondary mt-0.5">Hành động này không thể hoàn tác</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-5">
                Bạn có chắc chắn muốn xóa <span className="font-semibold text-text-primary">{selectedPosts.size} bài viết</span> đã chọn không?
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
