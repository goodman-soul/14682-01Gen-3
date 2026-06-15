import React from 'react';
import QuickActions from '@/components/home/QuickActions';
import HotDepartments from '@/components/home/HotDepartments';
import NoticeMarquee from '@/components/home/NoticeMarquee';
import { useAppStore } from '@/store/useAppStore';
import { ArrowRight, Clock, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '@/components/common/Card';

const Home: React.FC = () => {
  const campus = useAppStore((s) => s.getCurrentCampus());
  const patient = useAppStore((s) => s.getSelectedPatient());
  const navigate = useNavigate();
  const appointments = useAppStore((s) => s.appointmentHistory).filter((a) => a.status === '待就诊');

  return (
    <div className="page-container animate-fade-in">
      <section
        className="rounded-card p-6 lg:p-8 mb-8 text-white relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${campus.brandColor} 0%, ${campus.brandColor}dd 50%, ${campus.brandColorLight}aa 100%)`,
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-15 translate-x-1/3 -translate-y-1/3 bg-white" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 -translate-x-1/4 translate-y-1/4 bg-white" />

        <div className="relative z-10">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl">{campus.logo}</span>
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold mb-1">{campus.name}</h1>
                  <p className="text-white/90 text-lg">欢迎您，{patient?.name || '尊敬的用户'}！</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-lg bg-white/20 px-4 py-2 rounded-lg backdrop-blur">
                <Clock size={20} />
                <span>{campus.openingHours}</span>
              </div>
            </div>
          </div>

          {appointments.length > 0 && (
            <div className="bg-white/20 backdrop-blur rounded-xl p-5 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-xl p-4 text-center">
                  <Award size={32} style={{ color: campus.brandColor }} />
                </div>
                <div>
                  <p className="text-white/80 text-base mb-1">您有待就诊预约</p>
                  <p className="text-xl font-bold">
                    {appointments[0].department} - {appointments[0].doctor}
                    <span className="mx-2 text-white/70">|</span>
                    {appointments[0].date} {appointments[0].time}
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 bg-white px-5 py-3 rounded-lg font-bold text-lg hover:bg-white/90 transition-colors min-h-btn"
                style={{ color: campus.brandColor }}
              >
                查看详情
                <ArrowRight size={22} />
              </button>
            </div>
          )}
        </div>
      </section>

      <NoticeMarquee />

      <QuickActions />

      <HotDepartments />

      <section className="grid md:grid-cols-3 gap-6 mb-8">
        <Card hoverable={false} className="!p-6">
          <div className="text-5xl mb-4">💊</div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">慢性病配药</h3>
          <p className="text-base text-gray-500 mb-4 leading-relaxed">
            高血压、糖尿病等慢性病在线续方配药，送药到家
          </p>
          <button
            className="font-bold text-base flex items-center gap-1 transition-opacity hover:opacity-80"
            style={{ color: campus.brandColor }}
          >
            立即申请 <ArrowRight size={18} />
          </button>
        </Card>

        <Card hoverable={false} className="!p-6">
          <div className="text-5xl mb-4">🚗</div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">停车导航</h3>
          <p className="text-base text-gray-500 mb-4 leading-relaxed">
            查看各院区实时停车位，一键导航至最近入口
          </p>
          <button
            className="font-bold text-base flex items-center gap-1 transition-opacity hover:opacity-80"
            style={{ color: campus.brandColor }}
          >
            查看车位 <ArrowRight size={18} />
          </button>
        </Card>

        <Card hoverable={false} className="!p-6">
          <div className="text-5xl mb-4">📞</div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">在线咨询</h3>
          <p className="text-base text-gray-500 mb-4 leading-relaxed">
            专业医生团队在线答疑，看病前先咨询更省心
          </p>
          <button
            className="font-bold text-base flex items-center gap-1 transition-opacity hover:opacity-80"
            style={{ color: campus.brandColor }}
          >
            开始咨询 <ArrowRight size={18} />
          </button>
        </Card>
      </section>
    </div>
  );
};

export default Home;
