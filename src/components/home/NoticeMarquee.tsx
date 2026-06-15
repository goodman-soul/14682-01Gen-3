import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ChevronRight } from 'lucide-react';
import { useCampusNotices } from '@/hooks/useCampusData';

const NoticeMarquee: React.FC = () => {
  const navigate = useNavigate();
  const notices = useCampusNotices();

  const importantNotices = notices.filter((n) => n.isImportant).slice(0, 3);

  if (importantNotices.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="rounded-card overflow-hidden border-2 border-red-100 bg-red-50">
        <div className="flex items-stretch">
          <div className="bg-red-600 text-white px-5 py-4 flex items-center gap-2 font-bold text-lg flex-shrink-0">
            <AlertCircle size={24} />
            <span>重要通知</span>
          </div>
          <div className="flex-1 overflow-hidden relative">
            {importantNotices.length === 1 ? (
              <div
                className="flex items-center px-5 py-4 cursor-pointer hover:bg-red-100/50 transition-colors min-h-[72px]"
                onClick={() => navigate(`/notices/${importantNotices[0].id}`)}
              >
                <span className="text-lg font-semibold text-red-800 truncate flex-1">
                  {importantNotices[0].title}
                </span>
                <span className="text-sm text-red-600 ml-3 flex-shrink-0">
                  {importantNotices[0].publishDate}
                </span>
                <ChevronRight size={20} className="text-red-400 ml-1 flex-shrink-0" />
              </div>
            ) : (
              <div className="animate-marquee whitespace-nowrap py-4 px-5 flex items-center gap-16 min-h-[72px]">
                {[...importantNotices, ...importantNotices].map((notice, idx) => (
                  <span
                    key={`${notice.id}-${idx}`}
                    className="inline-flex items-center text-lg text-red-800 cursor-pointer hover:underline gap-3"
                    onClick={() => navigate(`/notices/${notice.id}`)}
                  >
                    <span className="font-semibold">【{notice.category}】</span>
                    <span>{notice.title}</span>
                    <span className="text-sm text-red-500">— {notice.publishDate}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeMarquee;
