import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, AlertCircle, Megaphone, Newspaper, BookOpen, Activity } from 'lucide-react';
import { useCampusNotices } from '@/hooks/useCampusData';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';
import { useAppStore } from '@/store/useAppStore';
import { NoticeCategory } from '@/types';

const NoticesPage: React.FC = () => {
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const notices = useCampusNotices();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'全部' | NoticeCategory>('全部');

  const categories: Array<{ key: '全部' | NoticeCategory; icon: React.ReactNode }> = [
    { key: '全部', icon: <Megaphone size={20} /> },
    { key: '重要通知', icon: <AlertCircle size={20} /> },
    { key: '停诊通知', icon: <AlertCircle size={20} /> },
    { key: '健康科普', icon: <BookOpen size={20} /> },
    { key: '医院动态', icon: <Activity size={20} /> },
  ];

  const filteredNotices = notices.filter((n) => {
    if (activeCategory !== '全部' && n.category !== activeCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    }
    return true;
  });

  const getCategoryStyle = (category: NoticeCategory, isImportant: boolean) => {
    if (isImportant || category === '重要通知') {
      return { bg: 'bg-red-100', text: 'text-red-700' };
    }
    const styles: Record<NoticeCategory, { bg: string; text: string }> = {
      '停诊通知': { bg: 'bg-orange-100', text: 'text-orange-700' },
      '健康科普': { bg: 'bg-green-100', text: 'text-green-700' },
      '医院动态': { bg: 'bg-blue-100', text: 'text-blue-700' },
      '重要通知': { bg: 'bg-red-100', text: 'text-red-700' },
    };
    return styles[category] || { bg: 'bg-gray-100', text: 'text-gray-700' };
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <span>📢</span>
        公告通知
      </h1>

      <Card hoverable={false} className="!p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          <div className="relative flex-1">
            <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索公告标题或内容..."
              className="input-field pl-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex-shrink-0 px-5 py-2 rounded-lg text-lg font-medium min-h-btn transition-colors flex items-center gap-2 ${
                  activeCategory === cat.key
                    ? 'text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{ backgroundColor: activeCategory === cat.key ? campus.brandColor : undefined }}
              >
                {cat.icon}
                {cat.key}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
        <p className="text-lg text-gray-600">
          共 <span className="font-bold" style={{ color: campus.brandColor }}>{filteredNotices.length}</span> 条公告
        </p>
      </div>

      {filteredNotices.length === 0 ? (
        <EmptyState
          icon="📭"
          title="暂无公告"
          description={searchQuery ? '未找到匹配的公告，请调整搜索条件' : '当前没有相关公告'}
        />
      ) : (
        <div className="space-y-4">
          {filteredNotices.map((notice) => {
            const style = getCategoryStyle(notice.category, notice.isImportant);
            return (
              <Card
                key={notice.id}
                onClick={() => navigate(`/notices/${notice.id}`)}
                className={`!p-6 !flex !items-start !gap-5 ${
                  notice.isImportant ? '!border-l-8' : ''
                }`}
                style={{ borderLeftColor: notice.isImportant ? '#E53935' : undefined }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 ${style.bg}`}
                >
                  {notice.isImportant ? '🚨' : notice.category === '停诊通知' ? '⏰' : notice.category === '健康科普' ? '💚' : notice.category === '医院动态' ? '📰' : '📢'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2 flex-wrap">
                        {notice.isImportant && (
                          <span className="tag bg-red-600 text-white text-base animate-pulse">
                            置顶
                          </span>
                        )}
                        <span className="flex items-center gap-2">
                          {notice.title}
                          <ChevronRight size={22} className="flex-shrink-0" style={{ color: campus.brandColor }} />
                        </span>
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <span className={`tag ${style.bg} ${style.text}`}>
                          {notice.category}
                        </span>
                        <span className="tag bg-gray-100 text-gray-600">
                          <Newspaper size={14} className="inline mr-1" />
                          {notice.publishDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-base text-gray-600 leading-relaxed line-clamp-2">
                    {notice.content.replace(/\n/g, ' ').slice(0, 150)}...
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NoticesPage;
