import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, FileText, AlertCircle } from 'lucide-react';
import { useCampusReports } from '@/hooks/useCampusData';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';
import { useAppStore } from '@/store/useAppStore';

const ReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const patient = useAppStore((s) => s.getSelectedPatient());
  const reports = useCampusReports(patient?.name);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'all' | 'available' | 'pending'>('all');

  const filteredReports = reports.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return r.name.toLowerCase().includes(q) || r.department.toLowerCase().includes(q) || r.type.toLowerCase().includes(q);
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'available') {
      return (
        <span className="tag bg-green-100 text-green-700 flex items-center gap-1">
          <FileText size={14} />
          已出报告
        </span>
      );
    }
    return (
      <span className="tag bg-yellow-100 text-yellow-700 flex items-center gap-1">
        <AlertCircle size={14} />
        待出报告
      </span>
    );
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      '检查报告': 'bg-blue-100 text-blue-700',
      '检验报告': 'bg-purple-100 text-purple-700',
      '体检报告': 'bg-orange-100 text-orange-700',
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <span>📋</span>
        报告查询
      </h1>

      <Card hoverable={false} className="!p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索报告名称、科室..."
              className="input-field pl-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {[
              { key: 'all', label: '全部' },
              { key: 'available', label: '已出' },
              { key: 'pending', label: '待出' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setStatusFilter(item.key as typeof statusFilter)}
                className={`px-5 py-2 rounded-lg text-lg font-medium min-h-btn transition-colors ${
                  statusFilter === item.key
                    ? 'text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{ backgroundColor: statusFilter === item.key ? campus.brandColor : undefined }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
        <p className="text-lg text-gray-600">
          共 <span className="font-bold" style={{ color: campus.brandColor }}>{filteredReports.length}</span> 份报告
        </p>
      </div>

      {filteredReports.length === 0 ? (
        <EmptyState
          icon="📋"
          title="暂无报告"
          description={searchQuery ? '未找到匹配的报告，请调整搜索条件' : '您目前没有相关的检查检验报告'}
        />
      ) : (
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card
              key={report.id}
              onClick={() => report.status === 'available' && navigate(`/reports/${report.id}`)}
              className={`!p-6 !flex !items-start !gap-5 ${report.status !== 'available' ? '!cursor-default' : ''}`}
            >
              <div
                className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 ${
                  report.status === 'available' ? '' : 'opacity-50'
                }`}
                style={{ backgroundColor: `${campus.brandColor}12` }}
              >
                {report.type === '检查报告' ? '🩻' : report.type === '检验报告' ? '🧪' : '📊'}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      {report.name}
                      {report.status === 'available' && (
                        <ChevronRight size={22} className="flex-shrink-0" style={{ color: campus.brandColor }} />
                      )}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className={`tag ${getTypeColor(report.type)}`}>{report.type}</span>
                      {getStatusBadge(report.status)}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-y-2 gap-x-4 text-base text-gray-600">
                  <div>
                    <span className="text-gray-400">就诊人：</span>
                    <span className="font-medium">{report.patientName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">科室：</span>
                    <span className="font-medium">{report.department}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">检查日期：</span>
                    <span className="font-medium">{report.examDate}</span>
                  </div>
                  {report.status === 'available' && (
                    <div>
                      <span className="text-gray-400">报告日期：</span>
                      <span className="font-medium">{report.reportDate}</span>
                    </div>
                  )}
                </div>

                {report.summary && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-base text-gray-700 leading-relaxed">
                      <span className="font-bold text-gray-800">报告摘要：</span>
                      {report.summary}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
