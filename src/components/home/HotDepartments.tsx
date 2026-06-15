import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCampusDepartments } from '@/hooks/useCampusData';
import Card from '@/components/common/Card';
import { useAppStore } from '@/store/useAppStore';

const HotDepartments: React.FC = () => {
  const navigate = useNavigate();
  const departments = useCampusDepartments();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const setSelectedDepartment = useAppStore((s) => s.setSelectedDepartment);

  const hotDepts = departments.slice(0, 10);

  const handleDepartmentClick = (deptId: string) => {
    setSelectedDepartment(deptId);
    navigate('/appointment');
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title !mb-0">
          <span>⭐</span>
          <span>热门科室</span>
        </h2>
        <button
          onClick={() => navigate('/appointment')}
          className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium text-base transition-colors hover:opacity-80"
          style={{ color: campus.brandColor }}
        >
          查看全部
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
        {hotDepts.map((dept) => (
          <Card
            key={dept.id}
            onClick={() => handleDepartmentClick(dept.id)}
            className="!p-5 !flex !flex-col !items-center !text-center"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-3"
              style={{ backgroundColor: `${campus.brandColor}12` }}
            >
              {dept.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{dept.name}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 leading-snug">{dept.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default HotDepartments;
