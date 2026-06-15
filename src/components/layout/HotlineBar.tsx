import React from 'react';
import { Phone } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const HotlineBar: React.FC = () => {
  const campus = useAppStore((s) => s.getCurrentCampus());

  const handleCall = () => {
    window.location.href = `tel:${campus.hotline.replace(/-/g, '')}`;
  };

  return (
    <div className="hotline-bar" onClick={handleCall} role="button" aria-label={`拨打服务热线${campus.hotline}`}>
      <Phone size={24} className="animate-pulse" />
      <span className="text-lg">
        24小时服务热线：{campus.hotline}（{campus.shortName}）
      </span>
    </div>
  );
};

export default HotlineBar;
