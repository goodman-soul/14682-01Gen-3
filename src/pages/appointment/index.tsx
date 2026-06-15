import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, User, Calendar, Clock, Stethoscope, ArrowLeft, X } from 'lucide-react';
import { useCampusDepartments, useCampusDoctors, useCampusSchedules, formatDateLabel } from '@/hooks/useCampusData';
import { useAppStore } from '@/store/useAppStore';
import { DEPARTMENT_CATEGORIES } from '@/data/departments';
import Card from '@/components/common/Card';
import BigButton from '@/components/common/BigButton';
import { Department, Doctor, Schedule, TimeSlot } from '@/types';
import ConfirmDialog from '@/components/common/ConfirmDialog';

type Step = 'department' | 'doctor' | 'schedule' | 'slot';

const AppointmentPage: React.FC = () => {
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const patient = useAppStore((s) => s.getSelectedPatient());

  const selectedDeptId = useAppStore((s) => s.selectedDepartmentId);
  const selectedDoctorId = useAppStore((s) => s.selectedDoctorId);
  const selectedDate = useAppStore((s) => s.selectedScheduleDate);
  const selectedSlotId = useAppStore((s) => s.selectedTimeSlotId);

  const setSelectedDepartment = useAppStore((s) => s.setSelectedDepartment);
  const setSelectedDoctor = useAppStore((s) => s.setSelectedDoctor);
  const setSelectedScheduleDate = useAppStore((s) => s.setSelectedScheduleDate);
  const setSelectedTimeSlot = useAppStore((s) => s.setSelectedTimeSlot);
  const clearSelection = useAppStore((s) => s.clearAppointmentSelection);
  const addAppointment = useAppStore((s) => s.addAppointment);

  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const departments = useCampusDepartments();
  const doctors = useCampusDoctors(selectedDeptId);
  const schedules = useCampusSchedules(selectedDoctorId, selectedDate);

  const filteredDepts = activeCategory === '全部'
    ? departments
    : departments.filter((d) => d.category === activeCategory);

  const getStep = (): Step => {
    if (selectedSlotId) return 'slot';
    if (selectedDate) return 'schedule';
    if (selectedDoctorId) return 'doctor';
    if (selectedDeptId) return 'department';
    return 'department';
  };

  const step = getStep();
  const selectedDept: Department | undefined = departments.find((d) => d.id === selectedDeptId);
  const selectedDoctor: Doctor | undefined = doctors.find((d) => d.id === selectedDoctorId) ||
    (selectedDoctorId ? useCampusDoctors().find((d) => d.id === selectedDoctorId) : undefined);
  const allDoctors = useCampusDoctors();
  const activeDoctor = selectedDoctor || (selectedDoctorId ? allDoctors.find((d) => d.id === selectedDoctorId) : undefined);

  const availableDates = useCampusSchedules(selectedDoctorId)
    .map((s) => s.date)
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort();

  const activeSchedule: Schedule | undefined = schedules[0];

  const selectedSlot: TimeSlot | undefined = activeSchedule?.timeSlots.find((s) => s.id === selectedSlotId);

  const handleConfirm = () => {
    if (!selectedDept || !activeDoctor || !selectedDate || !selectedSlot) return;
    const record = {
      id: `appt-${Date.now()}`,
      patientName: patient?.name || '王大爷',
      department: selectedDept.name,
      doctor: activeDoctor.name,
      date: selectedDate,
      time: `${selectedSlot.startTime}-${selectedSlot.endTime}`,
      campus: campus.shortName,
      status: '待就诊' as const,
      fee: selectedSlot.fee,
    };
    addAppointment(record);
    setShowConfirm(false);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    clearSelection();
    navigate('/');
  };

  const steps = [
    { key: 'department', label: '选择科室', icon: Stethoscope, done: !!selectedDeptId },
    { key: 'doctor', label: '选择医生', icon: User, done: !!selectedDoctorId },
    { key: 'schedule', label: '选择时间', icon: Calendar, done: !!selectedDate },
    { key: 'slot', label: '确认预约', icon: Clock, done: !!selectedSlotId },
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 flex items-center gap-3">
          <span>📅</span>
          预约挂号
        </h1>

        <div className="card !p-4 lg:!p-6 mb-6">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = step === s.key;
              const isDone = s.done;
              return (
                <React.Fragment key={s.key}>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isDone || isActive
                          ? 'text-white shadow-md'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                      style={{
                        backgroundColor: isDone || isActive ? campus.brandColor : undefined,
                      }}
                    >
                      {isDone ? <span className="text-xl">✓</span> : <Icon size={22} />}
                    </div>
                    <span className={`text-lg font-bold whitespace-nowrap ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {s.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`flex-shrink-0 w-10 lg:w-16 h-1.5 rounded-full ${
                        s.done ? '' : 'bg-gray-200'
                      }`}
                      style={{ backgroundColor: s.done ? campus.brandColor : undefined }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {(selectedDeptId || selectedDoctorId || selectedDate) && (
        <div className="mb-6 flex flex-wrap gap-3 items-center">
          {selectedDept && (
            <span
              className="tag text-lg px-4 py-2 cursor-pointer hover:opacity-80 flex items-center gap-1"
              style={{ backgroundColor: `${campus.brandColor}15`, color: campus.brandColor }}
              onClick={() => setSelectedDepartment(null)}
            >
              {selectedDept.icon} {selectedDept.name} <X size={16} />
            </span>
          )}
          {activeDoctor && (
            <span
              className="tag text-lg px-4 py-2 cursor-pointer hover:opacity-80 bg-blue-50 text-blue-700 flex items-center gap-1"
              onClick={() => setSelectedDoctor(null)}
            >
              {activeDoctor.avatar} {activeDoctor.name}（{activeDoctor.title}） <X size={16} />
            </span>
          )}
          {selectedDate && (
            <span
              className="tag text-lg px-4 py-2 cursor-pointer hover:opacity-80 bg-green-50 text-green-700 flex items-center gap-1"
              onClick={() => setSelectedScheduleDate(null)}
            >
              📆 {formatDateLabel(selectedDate)} <X size={16} />
            </span>
          )}
          <button
            onClick={clearSelection}
            className="ml-auto px-4 py-2 text-lg text-gray-500 hover:text-gray-700 flex items-center gap-1 min-h-touch"
          >
            <ArrowLeft size={18} /> 重新选择
          </button>
        </div>
      )}

      {step === 'department' && (
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card hoverable={false} className="!p-4 !sticky !top-44">
              <h3 className="text-xl font-bold mb-4 text-gray-800">科室分类</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('全部')}
                  className={`w-full text-left px-4 py-3 rounded-lg text-lg font-medium transition-colors min-h-btn ${
                    activeCategory === '全部'
                      ? 'text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  style={{ backgroundColor: activeCategory === '全部' ? campus.brandColor : undefined }}
                >
                  🏥 全部科室
                </button>
                {DEPARTMENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-lg font-medium transition-colors min-h-btn ${
                      activeCategory === cat
                        ? 'text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ backgroundColor: activeCategory === cat ? campus.brandColor : undefined }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">请选择科室（共 {filteredDepts.length} 个）</h3>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDepts.map((dept) => (
                <Card
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept.id)}
                  className="!p-5 !flex !items-start !gap-4"
                >
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                    style={{ backgroundColor: `${campus.brandColor}12` }}
                  >
                    {dept.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-xl font-bold text-gray-900">{dept.name}</h4>
                      <ChevronRight size={22} style={{ color: campus.brandColor }} />
                    </div>
                    <span className="tag mb-2 bg-gray-100 text-gray-600 text-sm">{dept.category}</span>
                    <p className="text-sm text-gray-500 line-clamp-2 leading-snug">{dept.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'doctor' && selectedDept && (
        <div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">请选择医生（共 {doctors.length} 位）</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {doctors.map((doc) => (
              <Card key={doc.id} onClick={() => setSelectedDoctor(doc.id)} className="!p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl"
                    style={{ backgroundColor: `${campus.brandColor}12` }}
                  >
                    {doc.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900">{doc.name}</h4>
                    <span
                      className="tag mt-1"
                      style={{ backgroundColor: `${campus.brandColor}15`, color: campus.brandColor }}
                    >
                      {doc.title}
                    </span>
                  </div>
                </div>
                <p className="text-base text-gray-600 leading-relaxed line-clamp-3">{doc.introduction}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {step === 'schedule' && activeDoctor && (
        <div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">请选择就诊日期</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-8">
            {availableDates.map((date) => (
              <Card
                key={date}
                onClick={() => setSelectedScheduleDate(date)}
                className={`!p-5 !text-center ${selectedDate === date ? '!ring-4' : ''}`}
                style={{
                  // @ts-ignore
                  '--tw-ring-color': selectedDate === date ? campus.brandColor : undefined,
                } as React.CSSProperties}
              >
                <p className="text-lg font-bold text-gray-900 mb-1">{formatDateLabel(date).split(' ')[0]}</p>
                <p className="text-base text-gray-500 mb-2">{formatDateLabel(date).split(' ').slice(1).join(' ')}</p>
                <span
                  className="tag text-sm"
                  style={{ backgroundColor: `${campus.brandColor}15`, color: campus.brandColor }}
                >
                  有号源
                </span>
              </Card>
            ))}
          </div>
        </div>
      )}

      {step === 'slot' && activeSchedule && selectedSlot === undefined && (
        <div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">请选择时段</h3>

          <div className="card !p-6 mb-6 flex items-center gap-4 flex-wrap">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl"
              style={{ backgroundColor: `${campus.brandColor}12` }}
            >
              {activeDoctor?.avatar}
            </div>
            <div className="flex-1">
              <p className="text-xl font-bold text-gray-900">{activeDoctor?.name}（{activeDoctor?.title}）</p>
              <p className="text-lg text-gray-500">
                {formatDateLabel(selectedDate!)} · {selectedDept?.name}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {activeSchedule.timeSlots.map((slot) => {
              const isFull = slot.booked >= slot.capacity;
              return (
                <button
                  key={slot.id}
                  disabled={isFull}
                  onClick={() => setSelectedTimeSlot(slot.id)}
                  className={`p-5 rounded-xl border-2 transition-all text-left min-h-btn ${
                    isFull
                      ? 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
                      : 'border-gray-200 hover:shadow-md hover:-translate-y-0.5 bg-white'
                  } ${
                    selectedSlotId === slot.id ? '!border-3 shadow-lg' : ''
                  }`}
                  style={{
                    borderColor: selectedSlotId === slot.id ? campus.brandColor : undefined,
                    backgroundColor: selectedSlotId === slot.id ? `${campus.brandColor}08` : undefined,
                  }}
                >
                  <p className="text-lg font-bold mb-1" style={{ color: selectedSlotId === slot.id ? campus.brandColor : '#1a1a1a' }}>
                    {slot.startTime}
                  </p>
                  <p className="text-sm text-gray-500 mb-2">{slot.startTime} - {slot.endTime}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold" style={{ color: campus.brandColor }}>¥{slot.fee}</span>
                    <span className={`text-sm ${isFull ? 'text-red-500' : 'text-green-600'}`}>
                      {isFull ? '已满' : `余${slot.capacity - slot.booked}号`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedSlot && activeDoctor && selectedDept && selectedDate && (
        <div className="card !p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span>✅</span> 确认预约信息
          </h3>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-5 mb-8">
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">👤</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">就诊人</p>
                <p className="text-xl font-bold text-gray-900">{patient?.name || '王大爷'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">{selectedDept.icon}</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">就诊科室</p>
                <p className="text-xl font-bold text-gray-900">{selectedDept.name}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">{activeDoctor.avatar}</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">就诊医生</p>
                <p className="text-xl font-bold text-gray-900">{activeDoctor.name}（{activeDoctor.title}）</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">📆</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">就诊时间</p>
                <p className="text-xl font-bold text-gray-900">
                  {formatDateLabel(selectedDate)} {selectedSlot.startTime}-{selectedSlot.endTime}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">{campus.logo}</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">就诊院区</p>
                <p className="text-xl font-bold text-gray-900">{campus.shortName}</p>
                <p className="text-sm text-gray-500">{campus.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">💰</span>
              <div>
                <p className="text-sm text-gray-500 mb-1">挂号费用</p>
                <p className="text-2xl font-bold" style={{ color: campus.brandColor }}>¥{selectedSlot.fee}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <BigButton variant="secondary" fullWidth size="lg" onClick={clearSelection}>
              返回修改
            </BigButton>
            <BigButton fullWidth size="lg" onClick={() => setShowConfirm(true)}>
              确认预约
            </BigButton>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={showConfirm}
        title="确认预约挂号"
        message={`确认预约 ${selectedDept?.name} ${activeDoctor?.name}医生\n${selectedDate ? formatDateLabel(selectedDate) : ''} ${selectedSlot?.startTime}-${selectedSlot?.endTime}\n\n挂号费：¥${selectedSlot?.fee}\n\n预约成功后请按时就诊，如需取消请提前24小时操作。`}
        confirmText="确认预约"
        onConfirm={handleConfirm}
        onCancel={() => setShowConfirm(false)}
      />

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-fade-in">
          <div className="bg-white rounded-card p-10 max-w-md w-full shadow-2xl text-center">
            <div
              className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white shadow-xl"
              style={{ backgroundColor: campus.brandColor }}
            >
              <span className="text-5xl">✓</span>
            </div>
            <h3 className="text-3xl font-bold mb-3 text-gray-900">预约成功！</h3>
            <p className="text-lg text-gray-600 mb-2">
              {activeDoctor?.name}医生 · {selectedDept?.name}
            </p>
            <p className="text-lg text-gray-600 mb-8">
              {formatDateLabel(selectedDate!)} {selectedSlot?.startTime}-{selectedSlot?.endTime}
            </p>
            <div className="flex flex-col gap-3">
              <BigButton fullWidth size="lg" onClick={handleSuccessClose}>
                返回首页
              </BigButton>
              <BigButton variant="outline" fullWidth onClick={() => { setShowSuccess(false); navigate('/profile'); }}>
                查看我的预约
              </BigButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentPage;
