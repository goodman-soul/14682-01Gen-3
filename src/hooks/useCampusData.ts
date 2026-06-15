import { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { DEPARTMENTS } from '@/data/departments';
import { DOCTORS, SCHEDULES } from '@/data/doctors';
import { REPORTS } from '@/data/reports';
import { PAYMENTS } from '@/data/payments';
import { NOTICES } from '@/data/notices';
import { Department, Doctor, Schedule, MedicalReport, PaymentItem, Notice } from '@/types';

export const useCampusDepartments = (): Department[] => {
  const campus = useAppStore((s) => s.getCurrentCampus());
  return useMemo(() => {
    const available = DEPARTMENTS.filter((d) => d.campusAvailable.includes(campus.id));
    return available.sort((a, b) => {
      const ai = campus.departmentOrder.indexOf(a.id);
      const bi = campus.departmentOrder.indexOf(b.id);
      if (ai === -1 && bi === -1) return 0;
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
  }, [campus]);
};

export const useCampusDoctors = (departmentId?: string | null): Doctor[] => {
  const departments = useCampusDepartments();
  const deptIds = useMemo(() => departments.map((d) => d.id), [departments]);

  return useMemo(() => {
    let docs = DOCTORS.filter((doc) => {
      const dept = DEPARTMENTS.find((d) => d.id === doc.departmentId);
      return dept && deptIds.includes(dept.id);
    });
    if (departmentId) {
      docs = docs.filter((d) => d.departmentId === departmentId);
    }
    return docs;
  }, [deptIds, departmentId]);
};

export const useCampusSchedules = (doctorId?: string | null, date?: string | null): Schedule[] => {
  const campus = useAppStore((s) => s.getCurrentCampus());
  return useMemo(() => {
    let scheds = SCHEDULES.filter((s) => s.campusId === campus.id);
    if (doctorId) scheds = scheds.filter((s) => s.doctorId === doctorId);
    if (date) scheds = scheds.filter((s) => s.date === date);
    return scheds;
  }, [campus, doctorId, date]);
};

export const useCampusReports = (patientName?: string): MedicalReport[] => {
  return useMemo(() => {
    let reports = [...REPORTS];
    if (patientName) reports = reports.filter((r) => r.patientName === patientName);
    reports.sort((a, b) => (a.examDate < b.examDate ? 1 : -1));
    return reports;
  }, [patientName]);
};

export const useCampusPayments = (patientName?: string): PaymentItem[] => {
  return useMemo(() => {
    let payments = [...PAYMENTS];
    if (patientName) payments = payments.filter((p) => p.patientName === patientName);
    return payments;
  }, [patientName]);
};

export const useCampusNotices = (): Notice[] => {
  const campus = useAppStore((s) => s.getCurrentCampus());
  return useMemo(() => {
    const notices = NOTICES.filter((n) => n.campusScope.includes(campus.id) || n.campusScope.includes('all'));
    notices.sort((a, b) => {
      if (a.isImportant !== b.isImportant) return a.isImportant ? -1 : 1;
      return a.publishDate < b.publishDate ? 1 : -1;
    });
    return notices;
  }, [campus]);
};

export const formatDateLabel = (dateStr: string): string => {
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diff = Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));

  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekday = weekdays[date.getDay()];
  const md = `${date.getMonth() + 1}/${date.getDate()}`;

  if (diff === 0) return `今天 ${md} ${weekday}`;
  if (diff === 1) return `明天 ${md} ${weekday}`;
  if (diff === 2) return `后天 ${md} ${weekday}`;
  return `${md} ${weekday}`;
};
