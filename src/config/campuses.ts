import { HospitalCampus } from '@/types';

export const CAMPUSES: HospitalCampus[] = [
  {
    id: 'main',
    name: '市人民医院（集团总院）',
    shortName: '集团总院',
    type: 'main',
    logo: '🏥',
    brandColor: '#1E88E5',
    brandColorLight: '#BBDEFB',
    hotline: '400-888-1001',
    address: '市中心区人民路88号',
    departmentOrder: ['cardiology', 'neurology', 'oncology', 'orthopedics', 'pediatrics', 'obstetrics', 'surgery', 'internal', 'ophthalmology', 'dermatology', 'stomatology', 'ent', 'tcm', 'rehab', 'emergency'],
    openingHours: '周一至周日 全天24小时（急诊）/ 8:00-17:30（门诊）',
  },
  {
    id: 'branch-a',
    name: '市人民医院（东部分院）',
    shortName: '东部分院',
    type: 'branch',
    logo: '🏪',
    brandColor: '#43A047',
    brandColorLight: '#C8E6C9',
    hotline: '400-888-1002',
    address: '东区健康大道156号',
    departmentOrder: ['internal', 'surgery', 'pediatrics', 'obstetrics', 'orthopedics', 'cardiology', 'ophthalmology', 'stomatology', 'dermatology', 'tcm', 'rehab', 'neurology', 'oncology', 'ent', 'emergency'],
    openingHours: '周一至周六 8:00-17:30（急诊24小时）',
  },
  {
    id: 'community-south',
    name: '南区社区卫生服务中心',
    shortName: '南区社区门诊',
    type: 'community',
    logo: '🏡',
    brandColor: '#FB8C00',
    brandColorLight: '#FFE0B2',
    hotline: '400-888-1003',
    address: '南区祥和街32号',
    departmentOrder: ['internal', 'tcm', 'pediatrics', 'rehab', 'dermatology', 'stomatology', 'surgery', 'ophthalmology', 'cardiology', 'ent', 'orthopedics', 'obstetrics', 'neurology', 'oncology', 'emergency'],
    openingHours: '周一至周日 8:00-20:00',
  },
];

export const DEFAULT_CAMPUS_ID = 'main';
