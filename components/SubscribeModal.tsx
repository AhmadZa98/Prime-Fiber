import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, CheckCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

const SUBSCRIBE_API = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_SUBSCRIBE_API) || '/api/send-subscribe';
const RATE_LIMIT_MS = 60 * 1000; // دقيقة واحدة بين الطلبات

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName?: string;
}

const SubscribeModal: React.FC<SubscribeModalProps> = ({ isOpen, onClose, planName }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const lastSubmitTime = useRef<number>(0);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastSubmitTime.current < RATE_LIMIT_MS) {
      setSubmitError(t('subscribe.errorRateLimit'));
      return;
    }
    setSubmitError(null);
    setIsSending(true);
    try {
      const res = await fetch(SUBSCRIBE_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planName: planName || t('subscribe.planNotSelected'),
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
        }),
      });
      const data = res.ok ? null : await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || t('subscribe.errorGeneric'));
        return;
      }
      lastSubmitTime.current = now;
      setStep(2);
    } catch {
      setSubmitError(t('subscribe.errorNetwork'));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-[#0f172a] border border-blue-500/20 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.2)] overflow-hidden animate-in zoom-in-95 duration-300 text-right">
        {/* Decorative Gradient */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-orange-500 to-blue-600 animate-gradient"></div>

        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
        >
          <X size={20} />
        </button>

        <div className="p-8 md:p-10">
          {step === 1 ? (
            <>
              <div className="mb-8">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-4">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{t('subscribe.title')}</h3>
                <p className="text-slate-400">
                  {planName ? t('subscribe.subtitleWithPlan', { plan: planName }) : t('subscribe.subtitleGeneric')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-300 text-sm font-bold mb-2">{t('subscribe.labelName')}</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-right placeholder:text-slate-600"
                    placeholder={t('subscribe.placeholderName')}
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-bold mb-2">{t('subscribe.labelPhone')}</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-right placeholder:text-slate-600"
                    placeholder={t('subscribe.placeholderPhone')}
                    dir="ltr"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-bold mb-2">{t('subscribe.labelAddress')}</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-right placeholder:text-slate-600"
                    placeholder={t('subscribe.placeholderAddress')}
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                {submitError && (
                  <p className="text-red-400 text-sm mt-2 text-center">{submitError}</p>
                )}
                <button 
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-95 flex items-center justify-center gap-2 mt-6 group"
                >
                  {isSending ? t('subscribe.sending') : t('subscribe.submit')} <ArrowLeft size={18} className={`group-hover:-translate-x-1 transition-transform ${isSending ? 'opacity-70' : ''}`} />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{t('subscribe.successTitle')}</h3>
              <p className="text-slate-400 mb-8 max-w-xs mx-auto">
                {t('subscribe.successMessage')}
              </p>
              <button 
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-all"
              >
                {t('subscribe.backToSite')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscribeModal;
