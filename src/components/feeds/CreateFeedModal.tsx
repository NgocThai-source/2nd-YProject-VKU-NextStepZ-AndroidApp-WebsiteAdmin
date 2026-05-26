import { useState, useEffect } from 'react';
import { Save, Send, AlertCircle } from 'lucide-react';
import Modal from '../ui/Modal';
import TextField from '../ui/TextField';
import TextArea from '../ui/TextArea';
import SelectField from '../ui/SelectField';
import GradientButton from '../ui/GradientButton';
import type { Post, PostType, PostStatus } from '../../types';

interface CreateFeedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (post: Partial<Post> & { isDraft: boolean }) => void;
  editPost?: Post | null;
}

const defaultForm = {
  type: 'Article' as PostType,
  content: '',
  skillTags: '',
  authorName: '',
  authorEmail: '',
  authorPhone: '',
  authorRole: '',
  authorUserRole: 'sinh_vien' as 'sinh_vien' | 'nha_tuyen_dung' | 'khach',
  status: 'pending' as PostStatus,
};

const typeOptions = [
  { value: 'Article', label: 'Bài viết (Article)' },
  { value: 'Job', label: 'Việc làm (Job)' },
  { value: 'Tips', label: 'Mẹo nghề (Tips)' },
  { value: 'Story', label: 'Chia sẻ (Story)' },
];

const userRoleOptions = [
  { value: 'sinh_vien', label: 'Sinh viên' },
  { value: 'nha_tuyen_dung', label: 'Nhà tuyển dụng' },
  { value: 'khach', label: 'Khách' },
];

const statusOptions = [
  { value: 'active', label: 'Đang hoạt động' },
  { value: 'pending', label: 'Chờ duyệt' },
];

export default function CreateFeedModal({ isOpen, onClose, onSave, editPost }: CreateFeedModalProps) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editPost) {
      setForm({
        type: editPost.type,
        content: editPost.content,
        skillTags: editPost.skillTags.join(', '),
        authorName: editPost.authorName,
        authorEmail: editPost.authorEmail,
        authorPhone: editPost.authorPhone,
        authorRole: editPost.authorRole || '',
        authorUserRole: editPost.authorUserRole,
        status: editPost.isReported ? 'pending' as PostStatus : 'active' as PostStatus,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editPost, isOpen]);

  const updateField = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.content.trim()) newErrors.content = 'Nội dung bài viết là bắt buộc';
    if (!form.authorName.trim()) newErrors.authorName = 'Tên tác giả là bắt buộc';
    if (!form.authorEmail.trim()) newErrors.authorEmail = 'Email là bắt buộc';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.authorEmail)) {
      newErrors.authorEmail = 'Email không hợp lệ';
    }
    if (!form.authorPhone.trim()) newErrors.authorPhone = 'Số điện thoại là bắt buộc';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (isDraft: boolean) => {
    if (!validate()) return;
    setSaving(true);

    setTimeout(() => {
      const postData: Partial<Post> & { isDraft: boolean } = {
        type: form.type as PostType,
        content: form.content.trim(),
        skillTags: form.skillTags.split(',').map(t => t.trim()).filter(Boolean),
        authorName: form.authorName.trim(),
        authorEmail: form.authorEmail.trim(),
        authorPhone: form.authorPhone.trim(),
        authorRole: form.authorRole.trim() || null,
        authorUserRole: form.authorUserRole,
        isReported: !isDraft && form.status === 'pending' ? false : false,
        isDraft,
      };
      onSave(postData);
      setSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editPost ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
      size="xl"
    >
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-2">
        {/* Error Banner */}
        {Object.keys(errors).length > 0 && (
          <div className="flex items-start gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
            <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-400">Vui lòng điền đầy đủ thông tin bắt buộc</p>
              <p className="text-xs text-red-300/70 mt-0.5">Các trường bị thiếu được đánh dấu bên dưới</p>
            </div>
          </div>
        )}

        {/* Post Type & Status */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Loại bài viết & Trạng thái</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField
              label="Loại bài viết *"
              options={typeOptions}
              value={form.type}
              onChange={(e) => updateField('type', e.target.value)}
            />
            <SelectField
              label="Trạng thái"
              options={statusOptions}
              value={form.status}
              onChange={(e) => updateField('status', e.target.value)}
            />
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Nội dung bài viết</p>
          <div className="grid grid-cols-1 gap-4">
            <TextArea
              label="Nội dung *"
              placeholder="Nhập nội dung bài viết..."
              value={form.content}
              onChange={(e) => updateField('content', e.target.value)}
              error={errors.content}
              rows={8}
            />
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Tags kỹ năng</p>
          <div className="grid grid-cols-1 gap-4">
            <TextField
              label="Tags (phân cách bằng dấu phẩy)"
              placeholder="VD: React, TypeScript, Career"
              value={form.skillTags}
              onChange={(e) => updateField('skillTags', e.target.value)}
            />
          </div>
        </div>

        {/* Author Info */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Thông tin tác giả</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="Tên tác giả *"
              placeholder="VD: Nguyễn Văn A"
              value={form.authorName}
              onChange={(e) => updateField('authorName', e.target.value)}
              error={errors.authorName}
            />
            <SelectField
              label="Vai trò người dùng"
              options={userRoleOptions}
              value={form.authorUserRole}
              onChange={(e) => updateField('authorUserRole', e.target.value)}
            />
            <TextField
              label="Email *"
              placeholder="VD: email@example.com"
              type="email"
              value={form.authorEmail}
              onChange={(e) => updateField('authorEmail', e.target.value)}
              error={errors.authorEmail}
            />
            <TextField
              label="Số điện thoại *"
              placeholder="VD: 0901234567"
              type="tel"
              value={form.authorPhone}
              onChange={(e) => updateField('authorPhone', e.target.value)}
              error={errors.authorPhone}
            />
            <div className="sm:col-span-2">
              <TextField
                label="Chức danh / Vai trò"
                placeholder="VD: Senior Developer - VKU"
                value={form.authorRole}
                onChange={(e) => updateField('authorRole', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2 sticky bottom-0 bg-bg-card pb-2">
          <GradientButton variant="glass" onClick={onClose} className="flex-1">
            Hủy bỏ
          </GradientButton>
          <GradientButton
            variant="glass"
            onClick={() => handleSave(true)}
            loading={saving}
            icon={<Save size={16} />}
            className="flex-1"
          >
            Lưu nháp
          </GradientButton>
          <GradientButton
            onClick={() => handleSave(false)}
            loading={saving}
            icon={<Send size={16} />}
            className="flex-1"
          >
            {editPost ? 'Cập nhật' : 'Đăng bài'}
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}
