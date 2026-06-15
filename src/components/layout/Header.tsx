import React, { useState } from 'react';
import { MapPin, ChevronDown, User, Home } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import CampusSwitcher from './CampusSwitcher';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const [showCampusSwitcher, setShowCampusSwitcher] = useState(false);

  const navItems = [
    { path: '/', label: '首页', icon: <Home size={22} /> },
    { path: '/appointment', label: '预约挂号', icon: '📅' },
    { path: '/reports', label: '报告查询', icon: '📋' },
    { path: '/payment', label: '在线缴费', icon: '💰' },
    { path: '/notices', label: '公告通知', icon: '📢' },
    { path: '/profile', label: '个人中心', icon: <User size={22} /> },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="sticky top-0 z-30 shadow-md">
        <div
          className="text-white py-4 px-4 transition-colors duration-300"
          style={{ backgroundColor: campus.brandColor }}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-3 cursor-pointer min-h-touch px-2 py-1 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setShowCampusSwitcher(true)}
              role="button"
              aria-label="切换院区"
            >
              <span className="text-4xl">{campus.logo}</span>
              <div>
                <div className="text-xl font-bold flex items-center gap-1">
                  {campus.shortName}
                  <ChevronDown size={20} />
                </div>
                <div className="text-sm opacity-90 flex items-center gap-1">
                  <MapPin size={14} />
                  {campus.address}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`px-4 py-2 rounded-lg min-h-btn flex items-center gap-2 transition-colors ${
                    isActive(item.path)
                      ? 'bg-white text-gray-900 font-semibold shadow'
                      : 'hover:bg-white/15 text-white'
                  }`}
                >
                  {typeof item.icon === 'string' ? <span className="text-xl">{item.icon}</span> : item.icon}
                  <span className="text-base">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <nav className="md:hidden bg-white border-b border-gray-200 overflow-x-auto">
          <div className="flex gap-1 px-2 py-2 whitespace-nowrap">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex-shrink-0 px-4 py-3 rounded-lg min-h-btn flex flex-col items-center justify-center gap-1 text-base transition-colors ${
                  isActive(item.path)
                    ? 'font-bold'
                    : 'text-gray-600'
                }`}
                style={{
                  color: isActive(item.path) ? campus.brandColor : undefined,
                  backgroundColor: isActive(item.path) ? `${campus.brandColor}15` : undefined,
                }}
              >
                {typeof item.icon === 'string' ? <span className="text-2xl">{item.icon}</span> : item.icon}
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      <CampusSwitcher open={showCampusSwitcher} onClose={() => setShowCampusSwitcher(false)} />
    </>
  );
};

export default Header;
