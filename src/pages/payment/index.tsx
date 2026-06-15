import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, AlertTriangle, Clock, Wallet } from 'lucide-react';
import { useCampusPayments } from '@/hooks/useCampusData';
import Card from '@/components/common/Card';
import BigButton from '@/components/common/BigButton';
import EmptyState from '@/components/common/EmptyState';
import { useAppStore } from '@/store/useAppStore';
import ConfirmDialog from '@/components/common/ConfirmDialog';

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const campus = useAppStore((s) => s.getCurrentCampus());
  const patient = useAppStore((s) => s.getSelectedPatient());
  const pendingIds = useAppStore((s) => s.pendingPaymentIds);
  const togglePending = useAppStore((s) => s.togglePendingPayment);
  const clearPending = useAppStore((s) => s.clearPendingPayments);

  const payments = useCampusPayments(patient?.name);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const selectedPayments = payments.filter((p) => pendingIds.includes(p.id));
  const totalAmount = selectedPayments.reduce((sum, p) => sum + p.amount, 0);

  const allSelected = payments.length > 0 && selectedPayments.length === payments.length;

  const handleToggleAll = () => {
    if (allSelected) {
      clearPending();
    } else {
      payments.forEach((p) => {
        if (!pendingIds.includes(p.id)) togglePending(p.id);
      });
    }
  };

  const handlePaySuccess = () => {
    setShowConfirm(false);
    setShowSuccess(true);
    clearPending();
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      '挂号费': '🎫',
      '检查费': '🔬',
      '药费': '💊',
      '治疗费': '💉',
    };
    return icons[type] || '💰';
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <span>💰</span>
        在线缴费
      </h1>

      {payments.length === 0 ? (
        <EmptyState
          icon="✅"
          title="暂无待缴费用"
          description="您目前没有需要缴纳的费用，祝身体健康！"
        />
      ) : (
        <>
          <Card hoverable={false} className="!p-6 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <button
                onClick={handleToggleAll}
                className="flex items-center gap-3 text-lg font-medium min-h-btn"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border-3 transition-all ${
                    allSelected ? 'text-white border-transparent' : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: allSelected ? campus.brandColor : undefined }}
                >
                  {allSelected && <Check size={20} />}
                </div>
                <span>全选（共 {payments.length} 项待缴费）</span>
              </button>

              {selectedPayments.length > 0 && (
                <button
                  onClick={clearPending}
                  className="text-lg text-gray-500 hover:text-gray-700 min-h-btn px-3"
                >
                  清空选择
                </button>
              )}
            </div>
          </Card>

          <div className="space-y-4 mb-8">
            {payments.map((p) => {
              const isSelected = pendingIds.includes(p.id);
              return (
                <Card
                  key={p.id}
                  className={`!p-6 !flex !items-start !gap-5 ${isSelected ? '!ring-4' : ''}`}
                  style={{
                    // @ts-ignore
                    '--tw-ring-color': isSelected ? campus.brandColor : undefined,
                    backgroundColor: isSelected ? `${campus.brandColor}04` : undefined,
                  } as React.CSSProperties}
                >
                  <button
                    onClick={() => togglePending(p.id)}
                    className="mt-1"
                    aria-label={isSelected ? '取消选择' : '选择'}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border-3 transition-all ${
                        isSelected ? 'text-white border-transparent' : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: isSelected ? campus.brandColor : undefined }}
                    >
                      {isSelected && <Check size={20} />}
                    </div>
                  </button>

                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
                    style={{ backgroundColor: `${campus.brandColor}12` }}
                  >
                    {getTypeIcon(p.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-xl font-bold text-gray-900">{p.description}</h3>
                          <span
                            className="tag"
                            style={{ backgroundColor: `${campus.brandColor}15`, color: campus.brandColor }}
                          >
                            {p.type}
                          </span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-3xl font-bold" style={{ color: campus.brandColor }}>
                          ¥{p.amount}
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-y-2 gap-x-4 text-base text-gray-600">
                      <div>
                        <span className="text-gray-400">就诊人：</span>
                        <span className="font-medium">{p.patientName}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">科室：</span>
                        <span className="font-medium">{p.department}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} className="text-gray-400" />
                        <span className="text-gray-400">截止：</span>
                        <span className="font-medium text-amber-700">{p.deadline}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="sticky bottom-24 z-20">
            <Card hoverable={false} className="!p-6 !flex !flex-wrap !items-center !justify-between !gap-6 !shadow-2xl">
              <div className="flex items-center gap-4">
                <Wallet size={32} style={{ color: campus.brandColor }} />
                <div>
                  <p className="text-lg text-gray-500 mb-1">
                    已选择 <span className="font-bold" style={{ color: campus.brandColor }}>{selectedPayments.length}</span> 项
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg text-gray-600">应付金额：</span>
                    <span className="text-4xl font-bold" style={{ color: campus.brandColor }}>
                      ¥{totalAmount}
                    </span>
                  </div>
                </div>
              </div>

              <BigButton
                size="lg"
                fullWidth={false}
                disabled={selectedPayments.length === 0}
                onClick={() => setShowConfirm(true)}
                className="!min-w-[200px]"
              >
                去支付
                <ChevronRight size={22} />
              </BigButton>
            </Card>
          </div>
        </>
      )}

      <ConfirmDialog
        open={showConfirm}
        title="确认支付"
        variant="danger"
        message={`确认支付以下费用吗？\n\n${selectedPayments.map((p) => `· ${p.description}：¥${p.amount}`).join('\n')}\n\n合计：¥${totalAmount}\n\n支付成功后，可在"个人中心"查看缴费记录。`}
        confirmText={`立即支付 ¥${totalAmount}`}
        onConfirm={handlePaySuccess}
        onCancel={() => setShowConfirm(false)}
      />

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-fade-in">
          <div className="bg-white rounded-card p-10 max-w-md w-full shadow-2xl text-center">
            <div
              className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white shadow-xl"
              style={{ backgroundColor: '#43A047' }}
            >
              <span className="text-5xl">✓</span>
            </div>
            <h3 className="text-3xl font-bold mb-3 text-gray-900">支付成功！</h3>
            <p className="text-lg text-gray-600 mb-2">
              成功支付 <span className="font-bold text-2xl" style={{ color: campus.brandColor }}>¥{totalAmount}</span>
            </p>
            <p className="text-base text-gray-500 mb-8">
              电子发票已发送至您的账户，可在个人中心查看
            </p>
            <div className="flex flex-col gap-3">
              <BigButton fullWidth size="lg" onClick={() => { setShowSuccess(false); navigate('/'); }}>
                返回首页
              </BigButton>
              <BigButton variant="outline" fullWidth onClick={() => { setShowSuccess(false); navigate('/profile'); }}>
                查看缴费记录
              </BigButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
