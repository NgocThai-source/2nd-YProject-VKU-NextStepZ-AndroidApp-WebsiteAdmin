import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Ban,
  Unlock,
  CheckCircle,
  X,
  Send,
  UserCheck,
  AlertCircle,
  Check,
  Users,
  GraduationCap,
  Building2,
  Clock,
  Flag,
  AlertTriangle,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard';
import TextField from '../../components/ui/TextField';
import GradientButton from '../../components/ui/GradientButton';
import Badge, { getRoleBadgeVariant, getStatusBadgeVariant, getRoleLabel, getStatusLabel } from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import Checkbox from '../../components/ui/Checkbox';
import { mockUsers } from '../../data/mockUsers';
import type { User, UserRole, UserStatus } from '../../types';

type TabType = 'all' | 'sinh_vien' | 'nha_tuyen_dung' | 'pending' | 'reported';
type FilterStatus = 'all' | UserStatus;
type FilterRole = 'all' | UserRole;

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

function formatDateShort(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN');
}

// ============= MODALS =============

function MessageModal({ user, onClose }: { user: User; onClose: () => void }) {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      onClose();
    }, 1500);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Gửi tin nhắn" size="md">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
          <Avatar name={user.hoVaTen}  size="md" />
          <div>
            <p className="text-sm font-semibold text-text-primary">{user.hoVaTen}</p>
            <p className="text-xs text-text-secondary">{user.email}</p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Nội dung tin nhắn</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Nhập nội dung tin nhắn..."
            rows={5}
            className="w-full bg-bg-surface-variant border border-white/10 rounded-glass px-4 py-3 text-sm text-text-primary placeholder-text-tertiary transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
          />
        </div>
        <div className="flex gap-3 pt-2">
          <GradientButton variant="glass" onClick={onClose} className="flex-1">
            Hủy
          </GradientButton>
          <GradientButton
            onClick={handleSend}
            loading={sending}
            disabled={!message.trim()}
            icon={<Send size={16} />}
            className="flex-1"
          >
            Gửi tin nhắn
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}

function LockModal({ user, onClose, onConfirm }: { user: User; onClose: () => void; onConfirm: (reason: string) => void }) {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onConfirm(reason);
    }, 1000);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Khóa tài khoản" size="sm">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
          <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
            <AlertCircle size={20} className="text-red-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">Xác nhận khóa tài khoản</p>
            <p className="text-xs text-text-secondary mt-0.5">
              Tài khoản sẽ bị vô hiệu hóa tạm thời
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
          <Avatar name={user.hoVaTen}  size="sm" />
          <div>
            <p className="text-sm font-semibold text-text-primary">{user.hoVaTen}</p>
            <p className="text-xs text-text-secondary">{user.email}</p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Lý do khóa <span className="text-text-tertiary">(tùy chọn)</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Nhập lý do khóa tài khoản..."
            rows={3}
            className="w-full bg-bg-surface-variant border border-white/10 rounded-glass px-4 py-3 text-sm text-text-primary placeholder-text-tertiary transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
          />
        </div>
        <div className="flex gap-3 pt-2">
          <GradientButton variant="glass" onClick={onClose} className="flex-1">
            Hủy
          </GradientButton>
          <GradientButton variant="danger" onClick={handleConfirm} loading={loading} className="flex-1">
            Khóa tài khoản
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}

function UnlockModal({ user, onClose, onConfirm }: { user: User; onClose: () => void; onConfirm: () => void }) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onConfirm();
    }, 1000);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Mở khóa tài khoản" size="sm">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle size={20} className="text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">Xác nhận mở khóa</p>
            <p className="text-xs text-text-secondary mt-0.5">
              Tài khoản sẽ được kích hoạt trở lại
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
          <Avatar name={user.hoVaTen}  size="sm" />
          <div>
            <p className="text-sm font-semibold text-text-primary">{user.hoVaTen}</p>
            <p className="text-xs text-text-secondary">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <GradientButton variant="glass" onClick={onClose} className="flex-1">
            Hủy
          </GradientButton>
          <GradientButton variant="success" onClick={handleConfirm} loading={loading} className="flex-1">
            Mở khóa
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}

function ApproveModal({ user, onClose, onApprove, onReject }: { user: User; onClose: () => void; onApprove: () => void; onReject: () => void }) {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const handleAction = (type: 'approve' | 'reject') => {
    setAction(type);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (type === 'approve') onApprove();
      else onReject();
    }, 1000);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Duyệt đơn đăng ký" size="lg">
      <div className="space-y-4">
        <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/20">
          <p className="text-sm text-amber-300 font-medium flex items-center gap-2">
            <UserCheck size={16} />
            Đơn đăng ký nhà tuyển dụng - Chờ duyệt
          </p>
        </div>

        {user.employerInfo && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Tên công ty</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.tenCongTy}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Mã số thuế</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.maSoThue}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Người tuyển dụng</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.tenNguoiTuyenDung}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Lĩnh vực hoạt động</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.linhVucHoatDong}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 sm:col-span-2">
              <p className="text-xs text-text-tertiary mb-1">Địa chỉ công ty</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.diaChiCongTy}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Số điện thoại</p>
              <p className="text-sm font-semibold text-text-primary">{user.employerInfo.soDienThoai}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs text-text-tertiary mb-1">Ngày đăng ký</p>
              <p className="text-sm font-semibold text-text-primary">{formatDateShort(user.employerInfo.ngayDangKyVaiTro)}</p>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <GradientButton variant="danger" onClick={() => handleAction('reject')} loading={loading && action === 'reject'} className="flex-1">
            Từ chối
          </GradientButton>
          <GradientButton variant="success" onClick={() => handleAction('approve')} loading={loading && action === 'approve'} icon={<Check size={16} />} className="flex-1">
            Duyệt đơn
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}

function ReportModal({ user, onClose, onApprove, onReject }: { user: User; onClose: () => void; onApprove: () => void; onReject: () => void }) {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const handleAction = (type: 'approve' | 'reject') => {
    setAction(type);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (type === 'approve') onApprove();
      else onReject();
    }, 1000);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Người dùng bị báo cáo" size="md">
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
          <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
            <Flag size={20} className="text-red-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">Người dùng đã bị báo cáo</p>
            <p className="text-xs text-text-secondary mt-0.5">
              Tài khoản này đã bị người dùng khác báo cáo. Vui lòng kiểm tra và xử lý.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
          <Avatar name={user.hoVaTen} size="md" />
          <div>
            <p className="text-sm font-semibold text-text-primary">{user.hoVaTen}</p>
            <p className="text-xs text-text-secondary">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <GradientButton variant="danger" onClick={() => handleAction('reject')} loading={loading && action === 'reject'} className="flex-1">
            Xóa tài khoản
          </GradientButton>
          <GradientButton variant="success" onClick={() => handleAction('approve')} loading={loading && action === 'approve'} icon={<Check size={16} />} className="flex-1">
            Bỏ báo cáo
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}

// ============= EXPANDED ROW =============

function ExpandedStudentRow({ user }: { user: User }) {
  if (!user.studentInfo) return null;
  const s = user.studentInfo;

  return (
    <motion.tr
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-bg-surface-variant/50"
    >
      <td colSpan={6} className="px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <InfoItem label="Ngày đăng ký vai trò" value={formatDateShort(s.ngayDangKyVaiTro)} />
          <InfoItem label="Ngày sinh" value={formatDateShort(s.ngaySinh)} />
          <InfoItem label="Mã tỉnh/TP" value={s.maTinhThanhPho} />
          <InfoItem label="Mã trường ĐH" value={s.maTruongDaiHoc} />
          <InfoItem label="Chuyên ngành" value={s.chuyenNganh} />
          <InfoItem label="Năm tốt nghiệp" value={s.namTotNghiep.toString()} />
          <InfoItem label="Số điện thoại" value={s.soDienThoai} />
          <InfoItem label="Email liên lạc" value={s.emailLienLac} />
        </div>
      </td>
    </motion.tr>
  );
}

function ExpandedEmployerRow({ user }: { user: User }) {
  if (!user.employerInfo) return null;
  const e = user.employerInfo;

  return (
    <motion.tr
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-bg-surface-variant/50"
    >
      <td colSpan={6} className="px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <InfoItem label="Tên công ty" value={e.tenCongTy} />
          <InfoItem label="Địa chỉ công ty" value={e.diaChiCongTy} />
          <InfoItem label="Số điện thoại" value={e.soDienThoai} />
          <InfoItem label="Mã số thuế" value={e.maSoThue} />
          <InfoItem label="Ngày đăng ký vai trò" value={formatDateShort(e.ngayDangKyVaiTro)} />
          <InfoItem label="Người tuyển dụng" value={e.tenNguoiTuyenDung} />
          <InfoItem label="Lĩnh vực hoạt động" value={e.linhVucHoatDong} />
        </div>
      </td>
    </motion.tr>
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

// ============= MAIN COMPONENT =============

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterRole, setFilterRole] = useState<FilterRole>('all');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [modalUser, setModalUser] = useState<User | null>(null);

  const tabs = [
    { id: 'all' as TabType, label: 'Tất cả', count: users.length, icon: Users },
    { id: 'sinh_vien' as TabType, label: 'Sinh viên', count: users.filter(u => u.vaiTro === 'sinh_vien').length, icon: GraduationCap },
    { id: 'nha_tuyen_dung' as TabType, label: 'Nhà tuyển dụng', count: users.filter(u => u.vaiTro === 'nha_tuyen_dung').length, icon: Building2 },
    { id: 'pending' as TabType, label: 'Chờ duyệt', count: users.filter(u => u.trangThai === 'pending_approval').length, icon: Clock },
    { id: 'reported' as TabType, label: 'Đã báo cáo', count: users.filter(u => u.isReported).length, icon: AlertTriangle },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch =
        !searchQuery ||
        user.hoVaTen.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'sinh_vien' && user.vaiTro === 'sinh_vien') ||
        (activeTab === 'nha_tuyen_dung' && user.vaiTro === 'nha_tuyen_dung') ||
        (activeTab === 'pending' && user.trangThai === 'pending_approval') ||
        (activeTab === 'reported' && user.isReported);

      const matchesStatus = filterStatus === 'all' || user.trangThai === filterStatus;
      const matchesRole = filterRole === 'all' || user.vaiTro === filterRole;

      return matchesSearch && matchesTab && matchesStatus && matchesRole;
    });
  }, [users, searchQuery, activeTab, filterStatus, filterRole]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(new Set(paginatedUsers.map(u => u.id)));
    } else {
      setSelectedUsers(new Set());
    }
  };

  const handleSelectUser = (id: string, checked: boolean) => {
    const newSet = new Set(selectedUsers);
    if (checked) {
      newSet.add(id);
    } else {
      newSet.delete(id);
    }
    setSelectedUsers(newSet);
  };

  const handleLock = (user: User) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === user.id ? { ...u, trangThai: 'locked' as UserStatus } : u
      )
    );
    setModalUser(null);
  };

  const handleUnlock = (user: User) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === user.id ? { ...u, trangThai: 'active' as UserStatus } : u
      )
    );
    setModalUser(null);
  };

  const handleApprove = (user: User) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === user.id ? { ...u, trangThai: 'active' as UserStatus } : u
      )
    );
    setModalUser(null);
  };

  const handleReject = (user: User) => {
    setUsers(prev => prev.filter(u => u.id !== user.id));
    setModalUser(null);
  };

  const handleApproveReport = (user: User) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === user.id ? { ...u, isReported: false } : u
      )
    );
    setModalUser(null);
  };

  const handleRejectReport = (user: User) => {
    setUsers(prev => prev.filter(u => u.id !== user.id));
    setModalUser(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-text-primary">Quản lý người dùng</h1>
        <p className="text-text-secondary mt-1 text-sm">
          Quản lý tài khoản sinh viên, nhà tuyển dụng và duyệt đơn đăng ký.
        </p>
      </motion.div>

      {/* Search + Filters */}
      <GlassCard padding="md">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <TextField
              placeholder="Tìm kiếm theo tên, email, mã người dùng..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              showSearchIcon
              className="max-w-md"
            />
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={filterRole}
              onChange={(e) => {
                setFilterRole(e.target.value as FilterRole);
                setCurrentPage(1);
              }}
              className="bg-bg-surface-variant border border-white/10 rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-purple-500 transition-all"
            >
              <option value="all">Tất cả vai trò</option>
              <option value="sinh_vien">Sinh viên</option>
              <option value="nha_tuyen_dung">Nhà tuyển dụng</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value as FilterStatus);
                setCurrentPage(1);
              }}
              className="bg-bg-surface-variant border border-white/10 rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-purple-500 transition-all"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="locked">Bị khóa</option>
              <option value="pending_approval">Chờ duyệt</option>
            </select>
            {(searchQuery || filterRole !== 'all' || filterStatus !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterRole('all');
                  setFilterStatus('all');
                  setCurrentPage(1);
                }}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary text-sm transition-all"
              >
                <X size={14} /> Xóa lọc
              </button>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setCurrentPage(1);
              }}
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

      {/* Table */}
      <GlassCard padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className="border-b border-white/10"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <th className="px-4 py-3.5 text-left">
                  <Checkbox
                    checked={paginatedUsers.length > 0 && selectedUsers.size === paginatedUsers.length}
                    onChange={(checked) => handleSelectAll(checked)}
                    indeterminate={selectedUsers.size > 0 && selectedUsers.size < paginatedUsers.length}
                  />
                </th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Người dùng</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Vai trò</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Ngày tạo</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Trạng thái</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">BC</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider hidden xl:table-cell">Thông tin công ty</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <Users size={24} className="text-text-tertiary" />
                      </div>
                      <p className="text-text-secondary text-sm">Không tìm thấy người dùng nào</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user, index) => (
                  <>
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                      className={`border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer ${
                        expandedRow === user.id ? 'bg-white/[0.03]' : ''
                      } ${user.isReported ? 'bg-red-500/5' : ''}`}
                      onClick={() => setExpandedRow(expandedRow === user.id ? null : user.id)}
                    >
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedUsers.has(user.id)}
                          onChange={(checked) => handleSelectUser(user.id, checked)}
                        />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={user.hoVaTen}  size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-text-primary truncate max-w-[200px]">{user.hoVaTen}</p>
                            <p className="text-xs text-text-tertiary truncate max-w-[200px]">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={getRoleBadgeVariant(user.vaiTro)}>
                          {getRoleLabel(user.vaiTro)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-sm text-text-secondary">{formatDate(user.ngayTaoTaiKhoan)}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={getStatusBadgeVariant(user.trangThai)} dot>
                          {getStatusLabel(user.trangThai)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        {user.isReported && <Flag size={14} className="text-red-400" />}
                      </td>
                      {/* Company info column - inline for pending employers */}
                      <td className="px-4 py-3.5 hidden xl:table-cell" onClick={(e) => e.stopPropagation()}>
                        {user.vaiTro === 'nha_tuyen_dung' && user.employerInfo && (
                          <div className="flex flex-col gap-0.5 max-w-[220px]">
                            <span className="text-xs text-amber-400 font-medium">
                              {user.employerInfo.tenCongTy}
                            </span>
                            {user.trangThai === 'pending_approval' && (
                              <span className="text-[10px] text-text-tertiary truncate max-w-[220px]">
                                {user.employerInfo.diaChiCongTy}
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setModalUser({ ...user, _modal: 'message' } as User & { _modal: string })}
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-purple-500/15 flex items-center justify-center text-text-secondary hover:text-purple-400 transition-all duration-200"
                            title="Gửi tin nhắn"
                          >
                            <MessageSquare size={15} />
                          </button>

                          {user.trangThai === 'active' ? (
                            <button
                              onClick={() => setModalUser({ ...user, _modal: 'lock' } as User & { _modal: string })}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/15 flex items-center justify-center text-text-secondary hover:text-red-400 transition-all duration-200"
                              title="Khóa tài khoản"
                            >
                              <Ban size={15} />
                            </button>
                          ) : (
                            <button
                              onClick={() => setModalUser({ ...user, _modal: 'unlock' } as User & { _modal: string })}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-500/15 flex items-center justify-center text-text-secondary hover:text-emerald-400 transition-all duration-200"
                              title="Mở khóa"
                            >
                              <Unlock size={15} />
                            </button>
                          )}

                          {user.trangThai === 'pending_approval' && (
                            <button
                              onClick={() => setModalUser({ ...user, _modal: 'approve' } as User & { _modal: string })}
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-500/15 flex items-center justify-center text-text-secondary hover:text-emerald-400 transition-all duration-200"
                              title="Duyệt đơn"
                            >
                              <CheckCircle size={15} />
                            </button>
                          )}

                          {user.isReported && (
                            <button
                              onClick={() => setModalUser({ ...user, _modal: 'report' } as User & { _modal: string })}
                              className="w-8 h-8 rounded-lg bg-red-500/15 hover:bg-red-500/25 flex items-center justify-center text-red-400 transition-all duration-200"
                              title="Xem báo cáo"
                            >
                              <Flag size={15} />
                            </button>
                          )}

                          <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-text-primary transition-all duration-200">
                            {expandedRow === user.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          </button>
                        </div>
                      </td>
                    </motion.tr>

                    <AnimatePresence>
                      {expandedRow === user.id && (
                        <>
                          {user.vaiTro === 'sinh_vien' ? (
                            <ExpandedStudentRow key={`expand-${user.id}-student`} user={user} />
                          ) : (
                            <ExpandedEmployerRow key={`expand-${user.id}-employer`} user={user} />
                          )}
                        </>
                      )}
                    </AnimatePresence>
                  </>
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
                Hiển thị {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, filteredUsers.length)} của {filteredUsers.length}
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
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
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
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
                if (page > totalPages) return null;
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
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
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
              >
                <ChevronUp className="rotate-[90deg]" size={16} />
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      {/* Modals */}
      <AnimatePresence>
        {modalUser && (
          <>
            {(modalUser as User & { _modal: string })._modal === 'message' && (
              <MessageModal
                user={modalUser}
                onClose={() => setModalUser(null)}
              />
            )}
            {(modalUser as User & { _modal: string })._modal === 'lock' && (
              <LockModal
                user={modalUser}
                onClose={() => setModalUser(null)}
                onConfirm={() => handleLock(modalUser)}
              />
            )}
            {(modalUser as User & { _modal: string })._modal === 'unlock' && (
              <UnlockModal
                user={modalUser}
                onClose={() => setModalUser(null)}
                onConfirm={() => handleUnlock(modalUser)}
              />
            )}
            {(modalUser as User & { _modal: string })._modal === 'approve' && (
              <ApproveModal
                user={modalUser}
                onClose={() => setModalUser(null)}
                onApprove={() => handleApprove(modalUser)}
                onReject={() => handleReject(modalUser)}
              />
            )}
            {(modalUser as User & { _modal: string })._modal === 'report' && (
              <ReportModal
                user={modalUser}
                onClose={() => setModalUser(null)}
                onApprove={() => handleApproveReport(modalUser)}
                onReject={() => handleRejectReport(modalUser)}
              />
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
