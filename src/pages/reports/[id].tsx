import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Download, ZoomIn, ZoomOut } from 'lucide-react';
import Card from '@/components/common/Card';
import BigButton from '@/components/common/BigButton';
import { useAppStore } from '@/store/useAppStore';
import { REPORTS } from '@/data/reports';
import EmptyState from '@/components/common/EmptyState';

const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const [zoom, setZoom] = React.useState(1);

  const report = REPORTS.find((r) => r.id === id);

  if (!report) {
    return (
      <div className="page-container">
        <EmptyState icon="❓" title="报告不存在" description="找不到该报告，请返回列表重试" />
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-gray-900 min-h-btn px-3"
        >
          <ArrowLeft size={22} />
          返回报告列表
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border-2 border-gray-200 overflow-hidden">
            <button
              onClick={() => setZoom((z) => Math.max(0.8, z - 0.1))}
              className="p-3 hover:bg-gray-100 transition-colors min-h-touch"
              aria-label="缩小字体"
            >
              <ZoomOut size={22} />
            </button>
            <span className="px-4 py-3 font-bold border-x-2 border-gray-200 min-w-[80px] text-center text-lg">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}
              className="p-3 hover:bg-gray-100 transition-colors min-h-touch"
              aria-label="放大字体"
            >
              <ZoomIn size={22} />
            </button>
          </div>
          <BigButton variant="outline" icon={<Printer size={22} />}>
            打印
          </BigButton>
          <BigButton icon={<Download size={22} />}>下载</BigButton>
        </div>
      </div>

      <Card hoverable={false} className="!p-8" style={{ fontSize: `${zoom}rem` }}>
        <div className="border-b-2 pb-6 mb-8 text-center" style={{ borderColor: campus.brandColor }}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-5xl">{campus.logo}</span>
            <h1 className="text-3xl font-bold" style={{ color: campus.brandColor }}>
              {campus.name}
            </h1>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">{report.name}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-5 gap-x-10 mb-10 text-lg">
          <div>
            <p className="text-gray-500 mb-1">报告编号</p>
            <p className="font-bold text-gray-900">{report.id.toUpperCase()}-{report.examDate.replace(/-/g, '')}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">患者姓名</p>
            <p className="font-bold text-gray-900">{report.patientName}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">报告类型</p>
            <p className="font-bold text-gray-900">{report.type}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">就诊科室</p>
            <p className="font-bold text-gray-900">{report.department}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">接诊医生</p>
            <p className="font-bold text-gray-900">{report.doctor}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">检查日期</p>
            <p className="font-bold text-gray-900">{report.examDate}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">报告日期</p>
            <p className="font-bold text-gray-900">{report.reportDate}</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1">院区</p>
            <p className="font-bold text-gray-900">{campus.shortName}</p>
          </div>
        </div>

        {report.images && report.images.length > 0 && (
          <div className="mb-10">
            <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-gray-200">影像资料</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {report.images.map((img, idx) => (
                <div
                  key={idx}
                  className="aspect-video rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white text-lg relative overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.1),_transparent)]" />
                  <div className="relative text-center">
                    <div className="text-6xl mb-3">🩻</div>
                    <p className="text-base opacity-80">影像图 {idx + 1}</p>
                    <p className="text-sm opacity-50 mt-1">点击放大查看</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-10">
          <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-gray-200">报告内容</h3>
          <div className="bg-gray-50 rounded-xl p-6 leading-loose whitespace-pre-wrap text-gray-800">
            {report.content}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row md:justify-between md:items-end gap-6 text-base text-gray-600">
          <div>
            <p className="mb-1">报告医师：<span className="font-bold text-gray-900">{report.doctor}</span></p>
            <p>审核医师：<span className="font-bold text-gray-900">系统审核</span></p>
          </div>
          <div className="text-right">
            <p className="mb-1">签发时间：<span className="font-bold text-gray-900">{report.reportDate}</span></p>
            <p className="text-sm text-gray-400">本报告仅对本次标本/检查负责，如有疑问请及时咨询</p>
          </div>
        </div>
      </Card>

      <div className="mt-6 p-5 rounded-xl bg-amber-50 border-2 border-amber-200 text-lg text-amber-800 leading-relaxed">
        <p className="font-bold flex items-center gap-2 mb-2">
          <span>⚠️</span>
          重要提示
        </p>
        <p>
          本报告为电子报告，仅供参考。如有异常，请及时携带报告前往{campus.shortName}对应科室复诊。
          如有疑问可拨打服务热线：<span className="font-bold">{campus.hotline}</span>
        </p>
      </div>
    </div>
  );
};

export default ReportDetailPage;
