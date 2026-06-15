import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Calendar, CreditCard, FileText, Settings, Type,
  Plus, Check, Edit2, Trash2, ChevronRight, Phone, Award
} from 'lucide-react';
import Card from '@/components/common/Card';
import BigButton from '@/components/common/BigButton';
import { useAppStore } from '@/store/useAppStore';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { FontLevel, Patient } from '@/types';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const fontLevel = useAppStore((s) => s.fontLevel);
  const setFontLevel = useAppStore((s) => s.setFontLevel);
  const patients = useAppStore((s) => s.patients);
  const selectedPatientId = useAppStore((s) => s.selectedPatientId);
  const setSelectedPatient = useAppStore((s) => s.setSelectedPatient);
  const appointmentHistory = useAppStore((s) => s.appointmentHistory);

  const [activeTab, setActiveTab] = useState<'info' | 'appointments' | 'payments' | 'settings'>('info');
  const [showCancelConfirm, setShowCancelConfirm] = useState<string | null>(null);

  const fontOptions: { key: FontLevel; label: string; size: string }[] = [
    { key: 'standard', label: '标准字体', size: '18px' },
    { key: 'large', label: '大字体', size: '21px' },
    { key: 'xlarge', label: '特大字体', size: '24px' },
  ];

  const tabs = [
    { key: 'info' as const, label: '就诊人管理', icon: <User size={22} /> },
    { key: 'appointments' as const, label: '我的预约', icon: <Calendar size={22} /> },
    { key: 'payments' as const, label: '缴费记录', icon: <CreditCard size={22} /> },
    { key: 'settings' as const, label: '系统设置', icon: <Settings size={22} /> },
  ];

  const handleCancelAppointment = (id: string) => {
    setShowCancelConfirm(null);
  };

  const statusStyle = (status: string) => {
    switch (status) {
      case '待就诊': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: '⏰' };
      case '已完成': return { bg: 'bg-green-100', text: 'text-green-700', icon: '✅' };
      case '已取消': return { bg: 'bg-gray-100', text: 'text-gray-500', icon: '❌' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-700', icon: '' };
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <span>👤</span>
        个人中心
      </h1>

      <Card hoverable={false} className="!p-6 mb-6" style={{ background: `linear-gradient(135deg, ${campus.brandColor}dd 0%, ${campus.brandColor} 100%)` }}>
        <div className="flex items-center gap-6 flex-wrap text-white">
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-6xl">
            {selectedPatientId ? patients.find((p) => p.id === selectedPatientId)?.gender === '男' ? '👴' : '👵' : '👤'}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-3xl font-bold mb-2">
              {selectedPatientId ? patients.find((p) => p.id === selectedPatientId)?.name || '尊敬的用户' : '尊敬的用户'}
            </h2>
            <div className="flex flex-wrap gap-4 text-lg opacity-90">
              {selectedPatientId && (
                <>
                  <span>{patients.find((p) => p.id === selectedPatientId)?.gender} · {patients.find((p) => p.id === selectedPatientId)?.age}岁</span>
                  {patients.find((p) => p.id === selectedPatientId)?.medicalCard && (
                    <span className="flex items-center gap-1">
                      <Award size={18} />
                      医保卡号：{patients.find((p) => p.id === selectedPatientId)?.medicalCard}
                    </span>
                  )}
                </>
              )}
              <span className="flex items-center gap-1">
                <Phone size={18} />
                {selectedPatientId ? patients.find((p) => p.id === selectedPatientId)?.phone : '138****5678'}
              </span>
            </div>
          </div>
          <div className="text-center bg-white/15 backdrop-blur rounded-xl px-6 py-4">
            <p className="text-sm opacity-80 mb-1">当前就诊院区</p>
            <p className="text-2xl font-bold">{campus.logo} {campus.shortName}</p>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card hoverable={false} className="!p-3 !sticky !top-44">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-5 py-4 rounded-lg text-lg font-medium transition-colors min-h-btn mb-1 last:mb-0 ${
                  activeTab === tab.key
                    ? 'text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                style={{ backgroundColor: activeTab === tab.key ? campus.brandColor : undefined }}
              >
                {tab.icon}
                {tab.label}
                <ChevronRight size={20} className="ml-auto" />
              </button>
            ))}
          </Card>
        </div>

        <div className="lg:col-span-3">
          {activeTab === 'info' && (
            <div>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <h3 className="text-2xl font-bold text-gray-800">就诊人管理</h3>
                <BigButton variant="outline" icon={<Plus size={22} />}>
                  添加就诊人
                </BigButton>
              </div>

              <div className="space-y-4">
                {patients.map((patient: Patient) => {
                  const isActive = patient.id === selectedPatientId;
                  return (
                    <Card
                      key={patient.id}
                      className={`!p-6 !flex !items-start !gap-5 ${isActive ? '!ring-4' : ''}`}
                      style={{
                        // @ts-ignore
                        '--tw-ring-color': isActive ? campus.brandColor : undefined,
                        backgroundColor: isActive ? `${campus.brandColor}04` : undefined,
                      } as React.CSSProperties}
                    >
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0"
                        style={{ backgroundColor: `${campus.brandColor}15` }}
                      >
                        {patient.gender === '男' ? '👴' : '👵'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                              <h4 className="text-2xl font-bold text-gray-900">{patient.name}</h4>
                              {patient.isDefault && (
                                <span className="tag" style={{ backgroundColor: `${campus.brandColor}`, color: 'white' }}>
                                  默认就诊人
                                </span>
                              )}
                              {isActive && (
                                <span className="tag bg-green-100 text-green-700 flex items-center gap-1">
                                  <Check size={14} />
                                  当前选中
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-x-6 gap-y-1 text-base text-gray-600">
                              <span>{patient.gender} · {patient.age}岁</span>
                              <span>身份证：{patient.idCard}</span>
                              <span>手机：{patient.phone}</span>
                              {patient.medicalCard && <span>医保：{patient.medicalCard}</span>}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3 mt-4">
                          {!isActive && (
                            <BigButton variant="primary" size="default" onClick={() => setSelectedPatient(patient.id)}>
                              <Check size={18} className="!text-2xl" />
                              设为当前就诊人
                            </BigButton>
                          )}
                          <BigButton variant="outline" size="default" icon={<Edit2 size={20} />}>
                            编辑信息
                          </BigButton>
                          {!patient.isDefault && (
                            <BigButton variant="secondary" size="default" icon={<Trash2 size={20} />}>
                              删除
                            </BigButton>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">我的预约（共 {appointmentHistory.length} 条）</h3>

              {appointmentHistory.length === 0 ? (
                <Card hoverable={false}>
                  <div className="py-12 text-center">
                    <div className="text-7xl mb-4">📅</div>
                    <p className="text-xl font-bold text-gray-800 mb-2">暂无预约记录</p>
                    <p className="text-lg text-gray-500 mb-6">去预约挂号，享受便捷就医服务</p>
                    <BigButton onClick={() => navigate('/appointment')}>去预约挂号</BigButton>
                  </div>
                </Card>
              ) : (
                <div className="space-y-4">
                  {appointmentHistory.map((apt) => {
                    const style = statusStyle(apt.status);
                    return (
                      <Card key={apt.id} hoverable={false} className="!p-6">
                        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{style.icon}</span>
                            <div>
                              <h4 className="text-xl font-bold text-gray-900">
                                {apt.department} - {apt.doctor}
                              </h4>
                              <p className="text-lg text-gray-600">
                                {apt.patientName} · {apt.campus}
                              </p>
                            </div>
                          </div>
                          <span className={`tag ${style.bg} ${style.text} px-5 py-2 text-lg`}>
                            {apt.status}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-y-3 gap-x-8 mb-5 p-4 bg-gray-50 rounded-xl text-lg">
                          <div>
                            <span className="text-gray-500">就诊日期：</span>
                            <span className="font-bold">{apt.date}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">就诊时间：</span>
                            <span className="font-bold">{apt.time}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">挂号费用：</span>
                            <span className="font-bold" style={{ color: campus.brandColor }}>¥{apt.fee}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">预约号：</span>
                            <span className="font-bold">{apt.id.toUpperCase()}</span>
                          </div>
                        </div>

                        {apt.status === '待就诊' && (
                          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                            <BigButton variant="primary" size="default" icon={<Calendar size={20} />}>
                              添加到日历
                            </BigButton>
                            <BigButton variant="outline" size="default">
                              查看详情
                            </BigButton>
                            <BigButton
                              variant="danger"
                              size="default"
                              icon={<Trash2 size={20} />}
                              onClick={() => setShowCancelConfirm(apt.id)}
                            >
                              取消预约
                            </BigButton>
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'payments' && (
            <div>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <h3 className="text-2xl font-bold text-gray-800">缴费记录</h3>
                <BigButton variant="outline" onClick={() => navigate('/payment')}>
                  去缴费
                </BigButton>
              </div>

              <Card hoverable={false}>
                <div className="py-12 text-center">
                  <div className="text-7xl mb-4">💳</div>
                  <p className="text-xl font-bold text-gray-800 mb-2">暂无历史缴费记录</p>
                  <p className="text-lg text-gray-500 mb-6">缴费完成后，记录将显示在这里</p>
                  <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    <div className="p-4 rounded-xl bg-green-50">
                      <FileText size={32} className="mx-auto mb-2 text-green-600" />
                      <p className="text-base font-bold text-green-800">电子发票</p>
                      <p className="text-sm text-green-600">自动推送至账户</p>
                    </div>
                    <div className="p-4 rounded-xl bg-blue-50">
                      <CreditCard size={32} className="mx-auto mb-2 text-blue-600" />
                      <p className="text-base font-bold text-blue-800">多渠道支付</p>
                      <p className="text-sm text-blue-600">微信/支付宝/医保</p>
                    </div>
                    <div className="p-4 rounded-xl bg-purple-50">
                      <Settings size={32} className="mx-auto mb-2 text-purple-600" />
                      <p className="text-base font-bold text-purple-800">安全加密</p>
                      <p className="text-sm text-purple-600">保障支付安全</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <Card hoverable={false} className="!p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                  <Type size={28} />
                  字体大小设置
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  为方便老年用户阅读，提供三档字体大小。设置后将立即生效并自动保存。
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {fontOptions.map((opt) => {
                    const isActive = fontLevel === opt.key;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => setFontLevel(opt.key)}
                        className={`p-6 rounded-xl border-3 transition-all text-left ${
                          isActive ? 'shadow-lg scale-[1.02]' : 'border-gray-200 hover:border-gray-300'
                        }`}
                        style={{
                          borderColor: isActive ? campus.brandColor : undefined,
                          backgroundColor: isActive ? `${campus.brandColor}05` : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              isActive ? 'text-white' : 'bg-gray-100'
                            }`}
                            style={{ backgroundColor: isActive ? campus.brandColor : undefined }}
                          >
                            {isActive && <Check size={18} />}
                          </span>
                          {isActive && (
                            <span
                              className="tag px-3 py-1 font-bold"
                              style={{ backgroundColor: campus.brandColor, color: 'white' }}
                            >
                              当前使用
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-gray-900" style={{ fontSize: opt.size }}>
                          {opt.label}
                        </p>
                        <p className="text-base text-gray-500 mt-2">
                          基准字号 {opt.size}，适合大多数阅读场景
                        </p>
                      </button>
                    );
                  })}
                </div>
              </Card>

              <Card hoverable={false} className="!p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                  <Phone size={28} />
                  联系与帮助
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div
                    className="p-6 rounded-xl cursor-pointer hover:shadow-lg transition-all"
                    style={{ backgroundColor: `${campus.brandColor}08` }}
                    onClick={() => (window.location.href = `tel:${campus.hotline.replace(/-/g, '')}`)}
                  >
                    <div className="text-5xl mb-4">📞</div>
                    <p className="text-xl font-bold mb-1">24小时服务热线</p>
                    <p className="text-2xl font-bold" style={{ color: campus.brandColor }}>
                      {campus.hotline}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">点击可直接拨打</p>
                  </div>
                  <div className="p-6 rounded-xl bg-green-50">
                    <div className="text-5xl mb-4">💬</div>
                    <p className="text-xl font-bold mb-1">在线智能客服</p>
                    <p className="text-2xl font-bold text-green-700">7×24小时</p>
                    <p className="text-sm text-gray-500 mt-2">常见问题即时解答</p>
                  </div>
                </div>
              </Card>

              <Card hoverable={false} className="!p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">关于我们</h3>
                <div className="space-y-3 text-lg text-gray-600">
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">应用版本：</span> v1.0.0
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">服务覆盖：</span> 集团总院、东部分院、南区社区门诊
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">隐私政策</span>
                    <ChevronRight size={18} className="text-gray-400" />
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">用户协议</span>
                    <ChevronRight size={18} className="text-gray-400" />
                  </p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!showCancelConfirm}
        title="确认取消预约"
        variant="danger"
        message="确定要取消这个预约吗？\n取消后号源将释放给其他患者，如需再次就诊请重新预约。"
        confirmText="确认取消"
        onConfirm={() => showCancelConfirm && handleCancelAppointment(showCancelConfirm)}
        onCancel={() => setShowCancelConfirm(null)}
      />
    </div>
  );
};

export default ProfilePage;
