import { Doctor, Schedule } from '@/types';

export const DOCTORS: Doctor[] = [
  { id: 'd1', name: '张明华', title: '主任医师', departmentId: 'cardiology', avatar: '👨‍⚕️', introduction: '从事心血管病临床工作30年，擅长冠心病、高血压的诊治。' },
  { id: 'd2', name: '李秀兰', title: '副主任医师', departmentId: 'cardiology', avatar: '👩‍⚕️', introduction: '擅长心律失常、心力衰竭的药物治疗及介入治疗。' },
  { id: 'd3', name: '王建国', title: '主任医师', departmentId: 'neurology', avatar: '👨‍⚕️', introduction: '脑血管病专家，擅长脑卒中、头痛、眩晕的诊治。' },
  { id: 'd4', name: '陈美玲', title: '主任医师', departmentId: 'pediatrics', avatar: '👩‍⚕️', introduction: '从医35年，擅长小儿呼吸、消化系统疾病诊治。' },
  { id: 'd5', name: '刘志强', title: '副主任医师', departmentId: 'orthopedics', avatar: '👨‍⚕️', introduction: '擅长关节置换、脊柱疾病、运动损伤治疗。' },
  { id: 'd6', name: '赵敏', title: '副主任医师', departmentId: 'obstetrics', avatar: '👩‍⚕️', introduction: '擅长高危妊娠管理及妇科微创手术。' },
  { id: 'd7', name: '孙伟', title: '主任医师', departmentId: 'surgery', avatar: '👨‍⚕️', introduction: '普外科专家，擅长腹腔镜微创手术。' },
  { id: 'd8', name: '周芳', title: '副主任医师', departmentId: 'tcm', avatar: '👩‍⚕️', introduction: '中医世家传人，擅长脾胃调理、失眠治疗。' },
  { id: 'd9', name: '吴磊', title: '副主任医师', departmentId: 'internal', avatar: '👨‍⚕️', introduction: '全科医师，擅长常见内科疾病及慢性病管理。' },
  { id: 'd10', name: '郑雅琴', title: '主任医师', departmentId: 'ophthalmology', avatar: '👩‍⚕️', introduction: '眼科专家，擅长白内障手术及近视矫正。' },
  { id: 'd11', name: '钱建军', title: '副主任医师', departmentId: 'oncology', avatar: '👨‍⚕️', introduction: '肿瘤化疗专家，擅长肺癌、胃癌综合治疗。' },
  { id: 'd12', name: '马雪梅', title: '主治医师', departmentId: 'dermatology', avatar: '👩‍⚕️', introduction: '擅长痤疮、湿疹、脱发等常见皮肤病诊治。' },
  { id: 'd13', name: '何立群', title: '主任医师', departmentId: 'ent', avatar: '👨‍⚕️', introduction: '耳鼻喉专家，擅长过敏性鼻炎、中耳炎诊治。' },
  { id: 'd14', name: '冯丽丽', title: '主治医师', departmentId: 'stomatology', avatar: '👩‍⚕️', introduction: '擅长儿童牙科、牙齿修复、牙齿美白。' },
  { id: 'd15', name: '杨光', title: '副主任医师', departmentId: 'rehab', avatar: '👨‍⚕️', introduction: '康复医学专家，擅长神经康复和骨科康复。' },
];

const today = new Date();
const getDateStr = (offset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
};

const generateSlots = (baseFee: number): Schedule['timeSlots'] => {
  const times = [
    ['08:00', '08:30'], ['08:30', '09:00'], ['09:00', '09:30'], ['09:30', '10:00'],
    ['10:00', '10:30'], ['10:30', '11:00'], ['11:00', '11:30'],
    ['14:00', '14:30'], ['14:30', '15:00'], ['15:00', '15:30'], ['15:30', '16:00'], ['16:00', '16:30'],
  ];
  return times.map(([s, e], i) => ({
    id: `slot-${i}-${s}`,
    startTime: s,
    endTime: e,
    capacity: 8,
    booked: Math.floor(Math.random() * 9),
    fee: baseFee,
  }));
};

export const SCHEDULES: Schedule[] = [];
const campusIds = ['main', 'branch-a', 'community-south'];
DOCTORS.forEach((doc) => {
  for (let day = 0; day < 7; day++) {
    if (Math.random() > 0.4) {
      const campusIndex = doc.departmentId === 'oncology' ? 0 : Math.floor(Math.random() * 3);
      SCHEDULES.push({
        id: `sch-${doc.id}-${day}`,
        doctorId: doc.id,
        date: getDateStr(day),
        timeSlots: generateSlots(doc.title.includes('主任') ? 50 : 30),
        campusId: campusIds[campusIndex],
      });
    }
  }
});
