import { useState, useEffect } from 'react';
import { Save, Send, AlertCircle } from 'lucide-react';
import Modal from '../ui/Modal';
import TextField from '../ui/TextField';
import TextArea from '../ui/TextArea';
import SelectField from '../ui/SelectField';
import GradientButton from '../ui/GradientButton';
import type { Job, JobStatus, JobType } from '../../types';
import { jobCategories } from '../../data/mockJobs';

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (job: Partial<Job> & { isDraft: boolean }) => void;
  editJob?: Job | null;
}

const defaultForm = {
  tieuDe: '',
  moTa: '',
  yeuCau: '',
  quyenLoi: '',
  salaryMin: '',
  salaryMax: '',
  salaryType: 'range',
  loaiCongViec: 'full_time' as JobType,
  kinhNghiem: '',
  tinhThanhPho: '',
  quanHuyen: '',
  diaChi: '',
  danhMuc: 'IT',
  tags: '',
  trangThai: 'cho_duyet' as JobStatus,
  ngayHetHan: '',
};

const provinces = [
  { value: 'TP. Hồ Chí Minh', label: 'TP. Hồ Chí Minh' },
  { value: 'Hà Nội', label: 'Hà Nội' },
  { value: 'Đà Nẵng', label: 'Đà Nẵng' },
  { value: 'Cần Thơ', label: 'Cần Thơ' },
  { value: 'Hải Phòng', label: 'Hải Phòng' },
  { value: 'Biên Hòa', label: 'Biên Hòa - Đồng Nai' },
  { value: 'Nha Trang', label: 'Nha Trang - Khánh Hòa' },
  { value: 'Hải Dương', label: 'Hải Dương' },
  { value: 'Quảng Ninh', label: 'Quảng Ninh' },
  { value: 'Bình Dương', label: 'Bình Dương' },
];

const jobTypeOptions = [
  { value: 'full_time', label: 'Toàn thời gian' },
  { value: 'part_time', label: 'Bán thời gian' },
  { value: 'internship', label: 'Thực tập' },
  { value: 'remote', label: 'Từ xa' },
  { value: 'contract', label: 'Hợp đồng' },
];

const categoryOptions = jobCategories.map(c => ({ value: c.id, label: c.ten }));

const salaryTypeOptions = [
  { value: 'range', label: 'Mức lương cụ thể' },
  { value: 'negotiable', label: 'Thương lượng' },
  { value: 'hidden', label: 'Không hiển thị' },
];

const statusOptions = [
  { value: 'dang_tuyen', label: 'Đang tuyển' },
  { value: 'da_dong', label: 'Đã đóng' },
  { value: 'cho_duyet', label: 'Chờ duyệt' },
];

export default function CreateJobModal({ isOpen, onClose, onSave, editJob }: CreateJobModalProps) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editJob) {
      setForm({
        tieuDe: editJob.tieuDe,
        moTa: editJob.moTa,
        yeuCau: editJob.yeuCau,
        quyenLoi: editJob.quyenLoi,
        salaryMin: editJob.salary.min ? String(editJob.salary.min) : '',
        salaryMax: editJob.salary.max ? String(editJob.salary.max) : '',
        salaryType: editJob.salary.type,
        loaiCongViec: editJob.loaiCongViec,
        kinhNghiem: editJob.kinhNghiem,
        tinhThanhPho: editJob.tinhThanhPho,
        quanHuyen: editJob.quanHuyen,
        diaChi: editJob.diaChi,
        danhMuc: editJob.danhMuc,
        tags: editJob.tags.join(', '),
        trangThai: editJob.trangThai,
        ngayHetHan: editJob.ngayHetHan.split('T')[0],
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editJob, isOpen]);

  const updateField = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.tieuDe.trim()) newErrors.tieuDe = 'Tiêu đề là bắt buộc';
    if (!form.moTa.trim()) newErrors.moTa = 'Mô tả công việc là bắt buộc';
    if (!form.yeuCau.trim()) newErrors.yeuCau = 'Yêu cầu công việc là bắt buộc';
    if (!form.quyenLoi.trim()) newErrors.quyenLoi = 'Quyền lợi là bắt buộc';
    if (!form.kinhNghiem.trim()) newErrors.kinhNghiem = 'Yêu cầu kinh nghiệm là bắt buộc';
    if (!form.tinhThanhPho.trim()) newErrors.tinhThanhPho = 'Tỉnh/TP là bắt buộc';
    if (!form.diaChi.trim()) newErrors.diaChi = 'Địa chỉ là bắt buộc';
    if (!form.ngayHetHan.trim()) newErrors.ngayHetHan = 'Hạn nộp là bắt buộc';
    if (form.salaryType === 'range') {
      if (!form.salaryMin.trim()) newErrors.salaryMin = 'Mức lương tối thiểu là bắt buộc';
      else if (isNaN(Number(form.salaryMin)) || Number(form.salaryMin) < 0) newErrors.salaryMin = 'Mức lương không hợp lệ';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (isDraft: boolean) => {
    if (!validate()) return;
    setSaving(true);

    setTimeout(() => {
      const jobData: Partial<Job> & { isDraft: boolean } = {
        tieuDe: form.tieuDe.trim(),
        moTa: form.moTa.trim(),
        yeuCau: form.yeuCau.trim(),
        quyenLoi: form.quyenLoi.trim(),
        salary: {
          min: form.salaryType === 'range' ? Number(form.salaryMin) : 0,
          max: form.salaryType === 'range' ? Number(form.salaryMax) : 0,
          type: form.salaryType as 'range' | 'negotiable' | 'hidden' | 'fixed',
          currency: 'VND',
        },
        loaiCongViec: form.loaiCongViec,
        kinhNghiem: form.kinhNghiem.trim(),
        tinhThanhPho: form.tinhThanhPho,
        quanHuyen: form.quanHuyen.trim(),
        diaChi: form.diaChi.trim(),
        danhMuc: form.danhMuc,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        trangThai: isDraft ? 'cho_duyet' : (form.trangThai as JobStatus),
        ngayHetHan: form.ngayHetHan + 'T23:59:59',
        isDraft,
      };
      onSave(jobData);
      setSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editJob ? 'Chỉnh sửa tin tuyển dụng' : 'Tạo tin tuyển dụng mới'}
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

        {/* Basic Info */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Thông tin cơ bản</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <TextField
                label="Tiêu đề tin tuyển dụng *"
                placeholder="VD: Lập trình viên React Native"
                value={form.tieuDe}
                onChange={(e) => updateField('tieuDe', e.target.value)}
                error={errors.tieuDe}
              />
            </div>
            <SelectField
              label="Ngành nghề"
              options={categoryOptions}
              value={form.danhMuc}
              onChange={(e) => updateField('danhMuc', e.target.value)}
            />
            <SelectField
              label="Loại công việc"
              options={jobTypeOptions}
              value={form.loaiCongViec}
              onChange={(e) => updateField('loaiCongViec', e.target.value)}
            />
            <TextField
              label="Yêu cầu kinh nghiệm *"
              placeholder="VD: 2 năm"
              value={form.kinhNghiem}
              onChange={(e) => updateField('kinhNghiem', e.target.value)}
              error={errors.kinhNghiem}
            />
            <TextField
              label="Hạn nộp *"
              type="date"
              value={form.ngayHetHan}
              onChange={(e) => updateField('ngayHetHan', e.target.value)}
              error={errors.ngayHetHan}
            />
          </div>
        </div>

        {/* Salary */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Mức lương</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SelectField
              label="Loại lương"
              options={salaryTypeOptions}
              value={form.salaryType}
              onChange={(e) => updateField('salaryType', e.target.value)}
            />
            {form.salaryType === 'range' && (
              <>
                <TextField
                  label="Lương tối thiểu (VNĐ)"
                  type="number"
                  placeholder="VD: 15000000"
                  value={form.salaryMin}
                  onChange={(e) => updateField('salaryMin', e.target.value)}
                  error={errors.salaryMin}
                />
                <TextField
                  label="Lương tối đa (VNĐ)"
                  type="number"
                  placeholder="VD: 25000000"
                  value={form.salaryMax}
                  onChange={(e) => updateField('salaryMax', e.target.value)}
                />
              </>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Địa điểm làm việc</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SelectField
              label="Tỉnh/Thành phố *"
              options={provinces}
              value={form.tinhThanhPho}
              onChange={(e) => updateField('tinhThanhPho', e.target.value)}
              placeholder="Chọn tỉnh/tp"
            />
            <TextField
              label="Quận/Huyện"
              placeholder="VD: Quận 9"
              value={form.quanHuyen}
              onChange={(e) => updateField('quanHuyen', e.target.value)}
            />
            <div className="sm:col-span-1">
              <TextField
                label="Địa chỉ chi tiết *"
                placeholder="VD: Lầu 6, Tòa nhà..."
                value={form.diaChi}
                onChange={(e) => updateField('diaChi', e.target.value)}
                error={errors.diaChi}
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Mô tả công việc</p>
          <div className="grid grid-cols-1 gap-4">
            <TextArea
              label="Mô tả công việc *"
              placeholder="Mô tả chi tiết công việc, trách nhiệm, quyền hạn..."
              value={form.moTa}
              onChange={(e) => updateField('moTa', e.target.value)}
              error={errors.moTa}
              rows={5}
            />
            <TextArea
              label="Yêu cầu ứng viên *"
              placeholder="Kỹ năng, kinh nghiệm, bằng cấp cần thiết..."
              value={form.yeuCau}
              onChange={(e) => updateField('yeuCau', e.target.value)}
              error={errors.yeuCau}
              rows={5}
            />
            <TextArea
              label="Quyền lợi *"
              placeholder="Lương thưởng, bảo hiểm, cơ hội phát triển..."
              value={form.quyenLoi}
              onChange={(e) => updateField('quyenLoi', e.target.value)}
              error={errors.quyenLoi}
              rows={4}
            />
          </div>
        </div>

        {/* Tags & Status */}
        <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
          <p className="text-sm font-semibold text-text-primary mb-3">Thông tin bổ sung</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="Tags (phân cách bằng dấu phẩy)"
              placeholder="VD: React, TypeScript, Remote"
              value={form.tags}
              onChange={(e) => updateField('tags', e.target.value)}
            />
            <SelectField
              label="Trạng thái"
              options={statusOptions}
              value={form.trangThai}
              onChange={(e) => updateField('trangThai', e.target.value)}
            />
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
            {editJob ? 'Cập nhật' : 'Đăng tin'}
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
}
