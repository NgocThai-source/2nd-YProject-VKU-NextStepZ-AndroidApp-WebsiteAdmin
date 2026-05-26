export type UserRole = 'sinh_vien' | 'nha_tuyen_dung';
export type UserStatus = 'active' | 'locked' | 'pending_approval';

// ==================== JOB TYPES ====================

export type JobStatus = 'dang_tuyen' | 'da_dong' | 'het_han' | 'cho_duyet';
export type JobType = 'full_time' | 'part_time' | 'internship' | 'remote' | 'contract';
export type SalaryType = 'fixed' | 'range' | 'negotiable' | 'hidden';

export interface JobSalary {
  min: number;
  max: number;
  type: SalaryType;
  currency: string;
}

export interface JobEmployer {
  id: string;
  hoVaTen: string;
  email: string;
  tenCongTy: string;
  diaChiCongTy: string;
  linhVucHoatDong: string;
  logo?: string;
}

export interface Job {
  id: string;
  tieuDe: string;
  moTa: string;
  yeuCau: string;
  quyenLoi: string;
  salary: JobSalary;
  loaiCongViec: JobType;
  kinhNghiem: string;
  tinhThanhPho: string;
  quanHuyen: string;
  diaChi: string;
  danhMuc: string;
  tags: string[];
  nhaTuyenDung: JobEmployer;
  trangThai: JobStatus;
  noiBat: boolean;
  isReported: boolean;
  ngayTao: string;
  ngayCapNhat: string;
  ngayHetHan: string;
  soLuotXem: number;
  soLuotUngTuyen: number;
}

export interface JobCategory {
  id: string;
  ten: string;
  soLuong: number;
  icon: string;
}

export interface StudentInfo {
  ngayDangKyVaiTro: string;
  ngaySinh: string;
  maTinhThanhPho: string;
  maTruongDaiHoc: string;
  chuyenNganh: string;
  namTotNghiep: number;
  soDienThoai: string;
  emailLienLac: string;
}

export interface EmployerInfo {
  tenCongTy: string;
  diaChiCongTy: string;
  soDienThoai: string;
  maSoThue: string;
  ngayDangKyVaiTro: string;
  tenNguoiTuyenDung: string;
  linhVucHoatDong: string;
}

export interface User {
  id: string;
  hoVaTen: string;
  email: string;
  vaiTro: UserRole;
  ngayTaoTaiKhoan: string;
  trangThai: UserStatus;
  isReported: boolean;
  studentInfo?: StudentInfo;
  employerInfo?: EmployerInfo;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  content: string;
  sentAt: string;
}

export interface StatCard {
  label: string;
  value: number;
  icon: string;
  trend?: number;
  gradient?: boolean;
  accentColor?: string;
}

// ==================== POST / FEED TYPES ====================

export type PostType = 'Article' | 'Job' | 'Tips' | 'Story';
export type PostStatus = 'active' | 'pending' | 'reported' | 'deleted';

export interface PostComment {
  id: string;
  authorName: string;
  authorAvatar: string | null;
  content: string;
  createdAt: string;
  likeCount: number;
  isLiked: boolean;
}

export interface PostAuthor {
  id: string;
  name: string;
  avatar: string | null;
  email: string;
  phone: string;
  role: 'sinh_vien' | 'nha_tuyen_dung' | 'khach';
  authorRole: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string | null;
  authorRole: string | null;
  authorEmail: string;
  authorPhone: string;
  authorUserRole: 'sinh_vien' | 'nha_tuyen_dung' | 'khach';
  type: PostType;
  content: string;
  images: string[];
  skillTags: string[];
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  isReported: boolean;
  isHidden: boolean;
  createdAt: string;
  comments: PostComment[];
}

export interface PostStats {
  totalPosts: number;
  activePosts: number;
  pendingPosts: number;
  reportedPosts: number;
}
