import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, FileText, CreditCard, BellRing } from 'lucide-react';
import Card from '@/components/common/Card';

const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <CalendarCheck size={44} />,
      emoji: '📅',
      title: '预约挂号',
      subtitle: '在线预约，免去排队',
      path: '/appointment',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      icon: <FileText size={44} />,
      emoji: '📋',
      title: '报告查询',
      subtitle: '检验检查结果一键查',
      path: '/reports',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      icon: <CreditCard size={44} />,
      emoji: '💰',
      title: '在线缴费',
      subtitle: '方便快捷，不用排队',
      path: '/payment',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      icon: <BellRing size={44} />,
      emoji: '📢',
      title: '公告通知',
      subtitle: '医院动态及时知晓',
      path: '/notices',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
  ];

  return (
    <section className="mb-8">
      <h2 className="section-title">
        <span>🚀</span>
        <span>快捷服务</span>
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {actions.map((action) => (
          <Card
            key={action.path}
            onClick={() => navigate(action.path)}
            className="!p-6 group overflow-hidden relative"
          >
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity"
              style={{ background: action.gradient }}
            />
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg"
              style={{ background: action.gradient }}
            >
              <span className="text-4xl">{action.emoji}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:translate-x-1 transition-transform">
              {action.title}
            </h3>
            <p className="text-base text-gray-500 leading-relaxed">{action.subtitle}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
