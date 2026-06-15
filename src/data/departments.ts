import { Department } from '@/types';

export const DEPARTMENTS: Department[] = [
  { id: 'cardiology', name: '心血管内科', category: '内科', icon: '❤️', description: '诊治高血压、冠心病、心律失常等心血管疾病', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'neurology', name: '神经内科', category: '内科', icon: '🧠', description: '诊治头痛、中风、帕金森等神经系统疾病', campusAvailable: ['main', 'branch-a'] },
  { id: 'oncology', name: '肿瘤科', category: '内科', icon: '🎗️', description: '肿瘤的诊断、化疗与综合治疗', campusAvailable: ['main'] },
  { id: 'internal', name: '综合内科', category: '内科', icon: '🩺', description: '常见内科疾病的初步诊断与治疗', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'orthopedics', name: '骨科', category: '外科', icon: '🦴', description: '骨折、关节疾病、脊柱疾病诊治', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'surgery', name: '普外科', category: '外科', icon: '🔪', description: '甲状腺、胃肠、肝胆等外科手术', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'pediatrics', name: '儿科', category: '妇儿', icon: '👶', description: '0-14岁儿童常见病诊治与保健', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'obstetrics', name: '妇产科', category: '妇儿', icon: '🤰', description: '孕期保健、分娩及妇科疾病诊治', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'ophthalmology', name: '眼科', category: '五官', icon: '👁️', description: '近视、白内障、青光眼等眼病诊治', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'dermatology', name: '皮肤科', category: '五官', icon: '🧴', description: '湿疹、痤疮、皮炎等皮肤病诊治', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'stomatology', name: '口腔科', category: '五官', icon: '🦷', description: '龋齿、牙周病、牙齿修复等', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'ent', name: '耳鼻喉科', category: '五官', icon: '👂', description: '耳、鼻、咽喉疾病诊治', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'tcm', name: '中医科', category: '中医', icon: '🌿', description: '中医辨证论治、针灸、推拿', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'rehab', name: '康复医学科', category: '康复', icon: '💪', description: '术后康复、脑卒中康复、理疗', campusAvailable: ['main', 'branch-a', 'community-south'] },
  { id: 'emergency', name: '急诊科', category: '急诊', icon: '🚑', description: '24小时急危重症救治', campusAvailable: ['main', 'branch-a'] },
];

export const DEPARTMENT_CATEGORIES = ['内科', '外科', '妇儿', '五官', '中医', '康复', '急诊'];
