import React, { useState, useEffect, useRef } from 'react';
import { Gauge, ArrowDown, ArrowUp, Activity, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import SpeedTester from 'browser-speed-test';

// إعدادات الفحص — تحميل عبر browser-speed-test، والباقي قياس مخصص
const PING_URL = 'https://httpbin.org/get';
const PING_SAMPLES = 7;
const DOWNLOAD_TEST_URL = 'https://httpbin.org/bytes/5242880'; // 5 MB — ملف أكبر = قياس أدق
const DOWNLOAD_TEST_FREQUENCY = 5; // عدد مرات الفحص ثم متوسط
const UPLOAD_URL = 'https://httpbin.org/post';
const UPLOAD_CHUNK_SIZE = 512 * 1024; // 512 KB
const UPLOAD_DURATION_MS = 6000;
const UPLOAD_STREAMS = 4;

const median = (arr: number[]): number => {
  const a = [...arr].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};

// المكتبة تعيد السرعة بـ KB/s → تحويل إلى Mbps: KB/s * 8 / 1000
const kbpsToMbps = (kbps: number): number => (kbps * 8) / 1000;

const SpeedTest: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'pinging' | 'download' | 'upload' | 'finished'>('idle');
  const [ping, setPing] = useState(0);
  const [download, setDownload] = useState(0);
  const [upload, setUpload] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const measurePing = async (): Promise<number> => {
    const times: number[] = [];
    for (let i = 0; i < PING_SAMPLES; i++) {
      if (abortRef.current?.signal.aborted) throw new Error('cancelled');
      const start = performance.now();
      await fetch(`${PING_URL}?t=${Date.now()}_${i}`, { cache: 'no-store', mode: 'cors', signal: abortRef.current?.signal });
      times.push(performance.now() - start);
    }
    return Math.round(median(times));
  };

  const measureDownload = async (): Promise<number> => {
    const tester = new SpeedTester({
      url: DOWNLOAD_TEST_URL,
      testFrequency: DOWNLOAD_TEST_FREQUENCY,
      onProgress: (p) => setProgress(Math.min(50, (p / 100) * 50)),
    });
    const resultKbps = await tester.start();
    const mbps = kbpsToMbps(resultKbps);
    setDownload(Math.round(mbps));
    setProgress(50);
    return mbps;
  };

  const measureUpload = async (): Promise<number> => {
    const signal = abortRef.current?.signal;
    const blob = new Blob([new Uint8Array(UPLOAD_CHUNK_SIZE)], { type: 'application/octet-stream' });
    const startTime = performance.now();
    const durationMs = UPLOAD_DURATION_MS;
    const abortController = new AbortController();
    const timer = setTimeout(() => abortController.abort(), durationMs);
    const effectiveSignal = signal?.aborted ? signal : abortController.signal;

    const totalBytesRef = { current: 0 };

    const worker = async (): Promise<number> => {
      let bytes = 0;
      try {
        while (!effectiveSignal.aborted) {
          const res = await fetch(UPLOAD_URL, {
            method: 'POST',
            body: blob,
            mode: 'cors',
            signal: effectiveSignal,
            headers: { 'Content-Type': 'application/octet-stream' },
          });
          if (!res.ok) break;
          bytes += UPLOAD_CHUNK_SIZE;
          totalBytesRef.current += UPLOAD_CHUNK_SIZE;
          const elapsed = (performance.now() - startTime) / 1000;
          if (elapsed > 0) setUpload(Math.round((totalBytesRef.current * 8) / 1e6 / elapsed));
          setProgress(50 + (Math.min(1, (performance.now() - startTime) / durationMs) * 50));
        }
      } catch (_) {}
      return bytes;
    };

    const workers = Array.from({ length: UPLOAD_STREAMS }, () => worker());
    const results = await Promise.all(workers);
    clearTimeout(timer);
    const totalBytes = results.reduce((a, b) => a + b, 0);
    const elapsedSec = durationMs / 1000; // مدة ثابتة = قياس مستقر
    const mbps = (totalBytes * 8) / 1e6 / elapsedSec;
    setUpload(Math.round(mbps));
    setProgress(100);
    return mbps;
  };

  const startTest = async () => {
    setStatus('pinging');
    setPing(0);
    setDownload(0);
    setUpload(0);
    setProgress(0);
    setError(null);
    abortRef.current = new AbortController();

    try {
      const pingMs = await measurePing();
      setPing(pingMs);
      setStatus('download');

      const downloadMbps = await measureDownload();
      setDownload(Math.round(downloadMbps));
      setStatus('upload');

      await measureUpload();
      setStatus('finished');
    } catch (e) {
      const message = e instanceof Error ? e.message : 'فشل الفحص';
      setError(message === 'cancelled' ? '' : 'حدث خطأ أثناء فحص السرعة. تحقق من اتصالك وحاول مرة أخرى.');
      if (abortRef.current?.signal.aborted) {
        setStatus('idle');
        setProgress(0);
      } else {
        setStatus('finished');
      }
    }
  };

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const getGaugeRotation = () => {
    const value = status === 'download' ? download : status === 'upload' ? upload : status === 'finished' ? download : 0;
    // تحويل 0–1000 Mbps إلى -120 إلى 120 درجة (مقياس الإبرة)
    const rotation = (value / 1000) * 240 - 120;
    return Math.max(-120, Math.min(120, rotation));
  };

  const maxDash = 188.5; // (240 / 360) * (2 * PI * 45) ≈ 188.5

  return (
    <div className="min-h-screen bg-[#020617] pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden text-right">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl w-full relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
            فحص سرعة <span className="text-blue-500">برايم</span>
          </h1>
          <p className="text-slate-400 text-xl">تأكد من حصولك على القوة الكاملة للألياف الضوئية</p>
        </div>

        <div className="glass-card rounded-[3rem] p-8 md:p-16 border border-white/5 relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
          {/* Main Gauge */}
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12 flex items-center justify-center">
              {/* Gauge Background SVG - تدوير 150 درجة ليبدأ من الساعة 8 */}
              <svg className="absolute inset-0 w-full h-full" style={{ transform: 'rotate(150deg)' }} viewBox="0 0 100 100">
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800/50"
                  strokeDasharray={`${maxDash} 283`}
                  strokeLinecap="round"
                />
                <circle
                  cx="50" cy="50" r="45"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="8"
                  className="transition-all duration-300"
                  strokeDasharray={`${((status === 'download' ? download : status === 'upload' ? upload : status === 'finished' ? download : 0) / 1000) * maxDash} 283`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Needle Simulation - المحور في المنتصف، الدوران من -120 إلى 120 درجة */}
              <div 
                className="absolute w-1.5 h-32 md:h-40 bg-gradient-to-t from-orange-500 to-white origin-bottom transition-transform duration-300 rounded-full"
                style={{ 
                  bottom: '50%', 
                  transform: `rotate(${getGaugeRotation()}deg)`,
                  boxShadow: '0 0 25px rgba(249, 115, 22, 0.9)'
                }}
              ></div>

              {/* Center Info */}
              <div className="relative z-10 text-center translate-y-4">
                <div className="text-6xl md:text-8xl font-black text-white font-outfit tracking-tighter speed-glow leading-none">
                  {status === 'download' ? download : status === 'upload' ? upload : status === 'finished' ? download : '0'}
                </div>
                <div className="text-blue-500 font-bold uppercase tracking-widest text-sm mt-4">Mbps</div>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-8 w-full max-w-2xl border-t border-white/5 pt-12">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-slate-500 font-bold text-sm uppercase">
                  <Activity size={18} className="text-orange-500" />
                  Ping
                </div>
                <div className="text-3xl font-black text-white font-outfit">{ping || '--'}<span className="text-sm ml-1">ms</span></div>
              </div>
              <div className={`text-center space-y-2 transition-opacity ${status === 'upload' || status === 'finished' || status === 'download' ? 'opacity-100' : 'opacity-40'}`}>
                <div className="flex items-center justify-center gap-2 text-slate-500 font-bold text-sm uppercase">
                  <ArrowDown size={18} className="text-blue-500" />
                  Download
                </div>
                <div className="text-3xl font-black text-white font-outfit">{download || '--'}<span className="text-sm ml-1">Mbps</span></div>
              </div>
              <div className={`text-center space-y-2 transition-opacity ${status === 'finished' || (status === 'upload' && upload > 0) ? 'opacity-100' : 'opacity-40'}`}>
                <div className="flex items-center justify-center gap-2 text-slate-500 font-bold text-sm uppercase">
                  <ArrowUp size={18} className="text-orange-500" />
                  Upload
                </div>
                <div className="text-3xl font-black text-white font-outfit">{upload || '--'}<span className="text-sm ml-1">Mbps</span></div>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center font-medium">
                {error}
              </div>
            )}

            {/* Action Button */}
            <div className="mt-12 w-full flex justify-center">
              {status === 'idle' || status === 'finished' ? (
                <button 
                  onClick={() => startTest()}
                  className="group bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-[2rem] font-black text-2xl flex items-center gap-4 transition-all transform hover:scale-105 shadow-[0_20px_50px_rgba(59,130,246,0.3)] active:scale-95"
                >
                  {status === 'finished' ? <RotateCcw className="group-hover:rotate-180 transition-transform duration-500" /> : <Play fill="currentColor" />}
                  {status === 'finished' ? 'إعادة الفحص' : 'ابدأ الفحص'}
                </button>
              ) : (
                <div className="text-slate-400 font-bold text-xl flex items-center gap-4 bg-slate-800/50 px-8 py-4 rounded-2xl border border-white/5">
                  <span className="w-3 h-3 bg-orange-500 rounded-full animate-ping"></span>
                  جاري فحص {status === 'pinging' ? 'زمن الاستجابة' : status === 'download' ? 'سرعة التحميل' : 'سرعة الرفع'}...
                </div>
              )}
            </div>
          </div>
          
          {/* Status Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-800">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-orange-500 transition-all duration-300 shadow-[0_0_15px_#F97316]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Results Info */}
        {status === 'finished' && (
          <div className="mt-8 animate-in slide-in-from-bottom duration-500">
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 flex items-center gap-6 flex-row-reverse text-right">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                <ShieldCheck className="text-white w-10 h-10" />
              </div>
              <div className="flex-1">
                <h3 className="text-orange-500 font-black text-xl mb-1">اتصالك مثالي!</h3>
                <p className="text-slate-300 font-medium">نتائجك تتطابق مع معايير الأداء العالي لشبكة برايم فايبر. استمتع بتجربة إنترنت خالية من القيود.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeedTest;
