export type CampusType = 'main' | 'branch' | 'community';

export interface HospitalCampus {
  id: string;
  name: string;
  shortName: string;
  type: CampusType;
  logo: string;
  brandColor: string;
  brandColorLight: string;
  hotline: string;
  address: string;
  departmentOrder: string[];
  openingHours: string;
}

export interface Department {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  campusAvailable: string[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  departmentId: string;
  avatar: string;
  introduction: string;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  capacity: number;
  booked: number;
  fee: number;
}

export interface Schedule {
  id: string;
  doctorId: string;
  date: string;
  timeSlots: TimeSlot[];
  campusId: string;
}

export type ReportType = '检查报告' | '检验报告' | '体检报告';
export type ReportStatus = 'available' | 'pending';

export interface MedicalReport {
  id: string;
  patientName: string;
  type: ReportType;
  name: string;
  department: string;
  doctor: string;
  examDate: string;
  reportDate: string;
  status: ReportStatus;
  summary: string;
  content: string;
  images?: string[];
}

export type PaymentType = '挂号费' | '检查费' | '药费' | '治疗费';

export interface PaymentItem {
  id: string;
  patientName: string;
  type: PaymentType;
  description: string;
  amount: number;
  deadline: string;
  department: string;
}

export type NoticeCategory = '停诊通知' | '健康科普' | '医院动态' | '重要通知';

export interface Notice {
  id: string;
  title: string;
  category: NoticeCategory;
  content: string;
  publishDate: string;
  isImportant: boolean;
  campusScope: string[];
}

export interface Patient {
  id: string;
  name: string;
  idCard: string;
  phone: string;
  gender: '男' | '女';
  age: number;
  medicalCard?: string;
  isDefault: boolean;
}

export type FontLevel = 'standard' | 'large' | 'xlarge';

export interface AppointmentRecord {
  id: string;
  patientName: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  campus: string;
  status: '待就诊' | '已完成' | '已取消';
  fee: number;
}
