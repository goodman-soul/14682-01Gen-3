import { MedicalReport } from '@/types';

export const REPORTS: MedicalReport[] = [
  {
    id: 'r1',
    patientName: '王大爷',
    type: '检验报告',
    name: '血常规检查报告',
    department: '综合内科',
    doctor: '吴磊',
    examDate: '2026-06-10',
    reportDate: '2026-06-10',
    status: 'available',
    summary: '血常规基本正常，白细胞计数略高，建议复查。',
    content: `
一、白细胞计数（WBC）：10.8×10⁹/L （参考值：3.5-9.5）↑
二、红细胞计数（RBC）：4.6×10¹²/L （参考值：4.3-5.8）
三、血红蛋白（HGB）：145g/L （参考值：130-175）
四、血小板计数（PLT）：220×10⁹/L （参考值：125-350）
五、中性粒细胞百分比：68% （参考值：40-75）
六、淋巴细胞百分比：25% （参考值：20-50）

【检查结论】
白细胞计数轻度升高，可能与近期轻微感染或炎症有关。建议多喝水，注意休息，一周后复查血常规。如出现发热、咳嗽等症状，请及时就诊。
    `,
  },
  {
    id: 'r2',
    patientName: '王大爷',
    type: '检查报告',
    name: '胸部CT平扫',
    department: '影像科',
    doctor: '李明',
    examDate: '2026-06-08',
    reportDate: '2026-06-09',
    status: 'available',
    summary: '双肺未见明显异常，心影大小形态正常。',
    content: `
【影像所见】
双肺野透光度正常，肺纹理清晰，未见明显斑片、结节及肿块影。
双侧肺门结构清晰，纵隔居中，心影大小形态正常。
双侧胸腔未见积液，胸膜无增厚。
胸廓骨骼未见明显骨质破坏。

【影像诊断】
胸部CT平扫未见明显异常。
建议每年体检复查。
    `,
    images: ['ct-chest-1', 'ct-chest-2'],
  },
  {
    id: 'r3',
    patientName: '王大爷',
    type: '检验报告',
    name: '肝功能检查',
    department: '综合内科',
    doctor: '吴磊',
    examDate: '2026-06-10',
    reportDate: '2026-06-10',
    status: 'available',
    summary: '肝功能各项指标均在正常范围内。',
    content: `
谷丙转氨酶（ALT）：28U/L（参考值：0-40）
谷草转氨酶（AST）：25U/L（参考值：0-40）
总胆红素（TBIL）：12.5μmol/L（参考值：3.4-20.5）
直接胆红素（DBIL）：4.2μmol/L（参考值：0-6.8）
白蛋白（ALB）：45g/L（参考值：35-55）
球蛋白（GLB）：28g/L（参考值：20-40）

【检查结论】
肝功能各项指标正常。建议保持健康的生活习惯，少饮酒，避免过度劳累。
    `,
  },
  {
    id: 'r4',
    patientName: '王大爷',
    type: '检查报告',
    name: '心电图（ECG）',
    department: '心血管内科',
    doctor: '张明华',
    examDate: '2026-06-12',
    reportDate: '2026-06-12',
    status: 'pending',
    summary: '报告正在审核中，请稍后查看。',
    content: '',
  },
  {
    id: 'r5',
    patientName: '王大妈',
    type: '体检报告',
    name: '年度健康体检报告',
    department: '体检中心',
    doctor: '综合组',
    examDate: '2026-05-20',
    reportDate: '2026-05-25',
    status: 'available',
    summary: '整体健康状况良好，血压偏高，建议监测。',
    content: `
【一般检查】
身高：162cm  体重：65kg  BMI：24.7  血压：145/92mmHg

【内科检查】
心肺未见明显异常，腹软无压痛。

【外科检查】
甲状腺未触及肿大，四肢脊柱正常。

【眼科检查】
视力：左4.8 右4.9  眼底：未见异常。

【辅助检查】
血糖：5.6mmol/L  胆固醇：5.8mmol/L  甘油三酯：1.7mmol/L

【体检建议】
1. 血压偏高，建议定期监测，必要时心内科就诊。
2. 血脂轻度升高，建议低脂饮食，适当运动。
3. 体重指数偏高，建议控制饮食，增加运动。
    `,
  },
];
