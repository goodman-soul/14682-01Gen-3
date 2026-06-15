import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Share2 } from 'lucide-react';
import Card from '@/components/common/Card';
import BigButton from '@/components/common/BigButton';
import { useAppStore } from '@/store/useAppStore';
import { NOTICES } from '@/data/notices';
import EmptyState from '@/components/common/EmptyState';

const NoticeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());

  const notice = NOTICES.find((n) => n.id === id);

  if (!notice) {
    return (
      <div className="page-container">
        <EmptyState icon="❓" title="公告不存在" description="找不到该公告，请返回列表重试" />
      </div>
    );
  }

  const categoryStyle: Record<string, { bg: string; text: string }> = {
    '重要通知': { bg: 'bg-red-100', text: 'text-red-700' },
    '停诊通知': { bg: 'bg-orange-100', text: 'text-orange-700' },
    '健康科普': { bg: 'bg-green-100', text: 'text-green-700' },
    '医院动态': { bg: 'bg-blue-100', text: 'text-blue-700' },
  };
  const style = categoryStyle[notice.category] || { bg: 'bg-gray-100', text: 'text-gray-700' };

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-gray-900 min-h-btn px-3"
        >
          <ArrowLeft size={22} />
          返回公告列表
        </button>

        <BigButton variant="outline" size="default" icon={<Share2 size={22} />}>
          分享
        </BigButton>
      </div>

      {notice.isImportant && (
        <div
          className="rounded-xl p-5 mb-6 text-white flex items-center gap-4 animate-pulse"
          style={{ backgroundColor: '#E53935' }}
        >
          <span className="text-4xl">🚨</span>
          <div>
            <p className="text-xl font-bold">重要公告</p>
            <p className="text-base opacity-90">请仔细阅读以下内容，可能影响您的就诊安排</p>
          </div>
        </div>
      )}

      <Card hoverable={false} className="!p-8 lg:!p-12">
        <div className="mb-8 pb-8 border-b-2 border-gray-100">
          <div className="flex flex-wrap gap-3 mb-4">
            <span className={`tag ${style.bg} ${style.text} text-lg px-5 py-2`}>
              <Tag size={18} className="inline mr-2" />
              {notice.category}
            </span>
            <span className="tag bg-gray-100 text-gray-600 text-lg px-5 py-2">
              <Calendar size={18} className="inline mr-2" />
              发布时间：{notice.publishDate}
            </span>
            {notice.campusScope.length < 3 && notice.campusScope.length > 0 && (
              <span className="tag px-5 py-2 text-lg" style={{ backgroundColor: `${campus.brandColor}15`, color: campus.brandColor }}>
                {campus.logo} {campus.shortName}
              </span>
            )}
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            {notice.title}
          </h1>
        </div>

        <article className="text-lg leading-loose text-gray-800 whitespace-pre-wrap">
          {notice.content}
        </article>

        <div className="mt-12 pt-8 border-t border-gray-100">
          <div
            className="rounded-xl p-6 flex items-start gap-4"
            style={{ backgroundColor: `${campus.brandColor}08` }}
          >
            <span className="text-4xl">{campus.logo}</span>
            <div className="flex-1">
              <p className="text-xl font-bold mb-2" style={{ color: campus.brandColor }}>
                {campus.name}
              </p>
              <p className="text-base text-gray-600 mb-1">
                地址：{campus.address}
              </p>
              <p className="text-base text-gray-600 mb-1">
                服务热线：<span className="font-bold">{campus.hotline}</span>
              </p>
              <p className="text-base text-gray-600">
                接诊时间：{campus.openingHours}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-end">
        <BigButton variant="secondary" fullWidth={false} onClick={() => navigate(-1)}>
          返回列表
        </BigButton>
        <BigButton fullWidth={false} onClick={() => navigate('/')}>
          返回首页
        </BigButton>
      </div>
    </div>
  );
};

export default NoticeDetailPage;
