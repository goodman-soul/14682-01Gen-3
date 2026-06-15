import React from 'react';
import { X, Phone, MapPin, Clock, Check } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface CampusSwitcherProps {
  open: boolean;
  onClose: () => void;
}

const CampusSwitcher: React.FC<CampusSwitcherProps> = ({ open, onClose }) => {
  const currentCampus = useAppStore((s) => s.getCurrentCampus());
  const allCampuses = useAppStore((s) => s.getAllCampuses());
  const setCurrentCampus = useAppStore((s) => s.setCurrentCampus);

  if (!open) return null;

  const typeLabel = {
    main: '集团总院',
    branch: '分院',
    community: '社区门诊',
  };

  const handleSelect = (id: string) => {
    setCurrentCampus(id);
    setTimeout(onClose, 150);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-card md:rounded-card w-full md:max-w-2xl md:m-4 max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">选择就诊院区</h3>
            <p className="text-base text-gray-500 mt-1">
              当前院区：<span style={{ color: currentCampus.brandColor }} className="font-semibold">{currentCampus.shortName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-3 rounded-lg hover:bg-gray-100 transition-colors min-h-touch"
            aria-label="关闭"
          >
            <X size={28} className="text-gray-600" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-4">
          {allCampuses.map((campus) => {
            const isCurrent = campus.id === currentCampus.id;
            return (
              <button
                key={campus.id}
                onClick={() => handleSelect(campus.id)}
                className={`w-full text-left p-6 rounded-card border-3 transition-all duration-200 ${
                  isCurrent ? 'border-3 shadow-lg scale-[1.01]' : 'border-2 border-gray-100 hover:border-gray-200 hover:shadow-md'
                }`}
                style={{
                  borderColor: isCurrent ? campus.brandColor : undefined,
                  backgroundColor: isCurrent ? `${campus.brandColor}08` : 'white',
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="text-5xl p-3 rounded-xl flex-shrink-0"
                    style={{ backgroundColor: `${campus.brandColor}15` }}
                  >
                    {campus.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h4 className="text-xl font-bold text-gray-900">{campus.name}</h4>
                      {isCurrent && (
                        <span
                          className="tag flex items-center gap-1 text-white font-medium"
                          style={{ backgroundColor: campus.brandColor }}
                        >
                          <Check size={16} />
                          当前院区
                        </span>
                      )}
                    </div>
                    <span
                      className="tag mb-3 inline-block"
                      style={{
                        backgroundColor: `${campus.brandColor}15`,
                        color: campus.brandColor,
                      }}
                    >
                      {typeLabel[campus.type]}
                    </span>
                    <div className="space-y-2 text-base text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin size={18} className="flex-shrink-0" style={{ color: campus.brandColor }} />
                        <span>{campus.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={18} className="flex-shrink-0" style={{ color: campus.brandColor }} />
                        <span>服务热线：{campus.hotline}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={18} className="flex-shrink-0" style={{ color: campus.brandColor }} />
                        <span>{campus.openingHours}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CampusSwitcher;
