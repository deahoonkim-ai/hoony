'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Script from 'next/script';

/* ──────────────────── 타입 정의 ──────────────────── */
interface ShotRow {
  사출번호: number;
  작업시간: Date;
  사이클: number;
  피크압력: number;
  절환압력: number;
  쿠션: number;
  계량시간: number;
  충진시간: number;
  절환위치: number;
  보압압력: number;
  판정: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    XLSX: any;
    Chart: any;
  }
}

/* ──────────────────── 유틸 ──────────────────── */
function excelSerialToDate(serial: number): Date {
  return new Date((serial - 25569) * 86400000);
}

function parsePanjeong(val: any): string {
  if (val === undefined || val === null || val === '') return '0';
  const s = String(val).trim();
  if (s === '정상' || s === '관심' || s === '시정상') return s;
  return '0';
}

/* ──────────────────── 컴포넌트 ──────────────────── */
export default function DashboardPage() {
  const [data, setData] = useState<ShotRow[]>([]);
  const [fileName, setFileName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [aiInsight, setAiInsight] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [scriptsReady, setScriptsReady] = useState({ xlsx: false, chart: false });

  const lineRef = useRef<HTMLCanvasElement>(null);
  const donut1Ref = useRef<HTMLCanvasElement>(null);
  const donut2Ref = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allReady = scriptsReady.xlsx && scriptsReady.chart;

  /* ── 파일 파싱 ── */
  const processFile = useCallback(
    (file: File) => {
      if (!allReady) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const ab = e.target?.result;
        const wb = window.XLSX.read(ab, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json: any[] = window.XLSX.utils.sheet_to_json(ws, { defval: '' });

        const rows: ShotRow[] = json.map((r: any) => {
          const keys = Object.keys(r);
          const get = (i: number) => r[keys[i]];
          const num = (i: number) => Number(get(i)) || 0;

          const raw작업시간 = get(1);
          let 작업시간: Date;
          if (typeof raw작업시간 === 'number') {
            작업시간 = excelSerialToDate(raw작업시간);
          } else {
            작업시간 = new Date(raw작업시간);
          }

          return {
            사출번호: num(0),
            작업시간,
            사이클: num(2),
            피크압력: num(3),
            절환압력: num(4),
            쿠션: num(5),
            계량시간: num(6),
            충진시간: num(7),
            절환위치: num(8),
            보압압력: num(9),
            판정: parsePanjeong(get(10)),
          };
        });

        setData(rows);
        setFileName(file.name);
      };
      reader.readAsArrayBuffer(file);
    },
    [allReady],
  );

  /* ── 드래그앤드롭 ── */
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  /* ── 차트 렌더링 ── */
  useEffect(() => {
    if (data.length === 0 || !allReady) return;
    const Chart = window.Chart;

    // 기존 차트 파괴
    chartInstances.current.forEach((c) => c.destroy());
    chartInstances.current = [];

    // 1) 라인차트: x=쿠션, y=피크압력 (시간순)
    const sorted = [...data].sort(
      (a, b) => a.작업시간.getTime() - b.작업시간.getTime(),
    );
    if (lineRef.current) {
      const ctx = lineRef.current.getContext('2d');
      chartInstances.current.push(
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: sorted.map((r) =>
              r.작업시간.toLocaleString('ko-KR', {
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              }),
            ),
            datasets: [
              {
                label: '피크압력',
                data: sorted.map((r) => r.피크압력),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59,130,246,0.1)',
                tension: 0.3,
                pointRadius: 1.5,
                fill: true,
              },
              {
                label: '쿠션',
                data: sorted.map((r) => r.쿠션),
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245,158,11,0.1)',
                tension: 0.3,
                pointRadius: 1.5,
                yAxisID: 'y1',
                fill: true,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { position: 'top', labels: { color: '#1e293b', font: { size: 12 } } },
              title: {
                display: true,
                text: '작업시간별 피크압력 / 쿠션 추이',
                color: '#1e3a8a',
                font: { size: 15, weight: 'bold' },
              },
            },
            scales: {
              x: {
                ticks: { maxTicksLimit: 12, color: '#64748b', font: { size: 10 } },
                grid: { color: 'rgba(0,0,0,0.05)' },
              },
              y: {
                position: 'left',
                title: { display: true, text: '피크압력', color: '#3b82f6' },
                ticks: { color: '#3b82f6' },
                grid: { color: 'rgba(0,0,0,0.05)' },
              },
              y1: {
                position: 'right',
                title: { display: true, text: '쿠션', color: '#f59e0b' },
                ticks: { color: '#f59e0b' },
                grid: { drawOnChartArea: false },
              },
            },
          },
        }),
      );
    }

    // 2) 판정별 도넛
    const 판정Map: Record<string, number> = {};
    data.forEach((r) => {
      판정Map[r.판정] = (판정Map[r.판정] || 0) + 1;
    });
    if (donut1Ref.current) {
      const labels = Object.keys(판정Map);
      const values = Object.values(판정Map);
      const colors = ['#22c55e', '#f59e0b', '#ef4444', '#94a3b8', '#6366f1', '#ec4899'];
      const ctx = donut1Ref.current.getContext('2d');
      chartInstances.current.push(
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels,
            datasets: [{ data: values, backgroundColor: colors.slice(0, labels.length) }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom', labels: { color: '#1e293b', font: { size: 11 } } },
              title: {
                display: true,
                text: '판정별 비중',
                color: '#1e3a8a',
                font: { size: 15, weight: 'bold' },
              },
            },
          },
        }),
      );
    }

    // 3) 사이클 구간별 도넛
    const cycleMap: Record<string, number> = {};
    data.forEach((r) => {
      const bucket = r.사이클 < 10 ? '~10s' : r.사이클 < 20 ? '10~20s' : r.사이클 < 30 ? '20~30s' : r.사이클 < 40 ? '30~40s' : '40s+';
      cycleMap[bucket] = (cycleMap[bucket] || 0) + 1;
    });
    if (donut2Ref.current) {
      const labels = Object.keys(cycleMap);
      const values = Object.values(cycleMap);
      const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f97316', '#10b981', '#e11d48'];
      const ctx = donut2Ref.current.getContext('2d');
      chartInstances.current.push(
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels,
            datasets: [{ data: values, backgroundColor: colors.slice(0, labels.length) }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom', labels: { color: '#1e293b', font: { size: 11 } } },
              title: {
                display: true,
                text: '사이클 구간별 분포',
                color: '#1e3a8a',
                font: { size: 15, weight: 'bold' },
              },
            },
          },
        }),
      );
    }
  }, [data, allReady]);

  /* ── Gemini AI 인사이트 ── */
  useEffect(() => {
    if (data.length === 0) return;

    const fetchInsight = async () => {
      setAiLoading(true);
      setAiInsight('');

      // 통계 요약 생성
      const n = data.length;
      const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
      const 피크 = data.map((r) => r.피크압력);
      const 쿠션 = data.map((r) => r.쿠션);
      const 사이클 = data.map((r) => r.사이클);
      const 판정Count: Record<string, number> = {};
      data.forEach((r) => {
        판정Count[r.판정] = (판정Count[r.판정] || 0) + 1;
      });

      const summary = `사출성형 숏트 데이터 분석 (총 ${n}건)
- 피크압력: 평균 ${avg(피크).toFixed(1)}, 최소 ${Math.min(...피크).toFixed(1)}, 최대 ${Math.max(...피크).toFixed(1)}
- 쿠션: 평균 ${avg(쿠션).toFixed(1)}, 최소 ${Math.min(...쿠션).toFixed(1)}, 최대 ${Math.max(...쿠션).toFixed(1)}
- 사이클: 평균 ${avg(사이클).toFixed(1)}s, 최소 ${Math.min(...사이클).toFixed(1)}s, 최대 ${Math.max(...사이클).toFixed(1)}s
- 판정 분포: ${Object.entries(판정Count).map(([k, v]) => `${k}: ${v}건`).join(', ')}`;

      const prompt = `당신은 사출성형 공정 전문가입니다. 아래 데이터 요약을 분석하여 정확히 아래 형식으로 응답하세요:

**핵심 특징 3가지:**
1. (첫 번째 특징)
2. (두 번째 특징)
3. (세 번째 특징)

**주목할 만한 수치/패턴:**
(상세 설명)

**한줄 요약:**
(한줄 요약)

데이터:
${summary}`;

      try {
        const res = await fetch('/api/gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt }),
        });
        const json = await res.json();
        if (json.text) {
          setAiInsight(json.text);
        } else {
          setAiInsight('AI 분석을 완료할 수 없습니다. API 키를 확인해 주세요.');
        }
      } catch {
        setAiInsight('AI 서버 연결에 실패했습니다. 네트워크를 확인해 주세요.');
      } finally {
        setAiLoading(false);
      }
    };

    fetchInsight();
  }, [data]);

  /* ── 핵심 지표 계산 ── */
  const metrics = data.length > 0 ? (() => {
    const n = data.length;
    const avg = (arr: number[]) => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
    const 정상 = data.filter((r) => r.판정 === '정상').length;
    const 관심 = data.filter((r) => r.판정 === '관심').length;
    const 시정상 = data.filter((r) => r.판정 === '시정상').length;
    const 피크 = data.map((r) => r.피크압력);
    const 쿠션 = data.map((r) => r.쿠션);
    const 사이클 = data.map((r) => r.사이클);
    return {
      total: n,
      정상율: ((정상 / n) * 100).toFixed(1),
      관심건: 관심,
      시정상건: 시정상,
      avgPeak: avg(피크),
      maxPeak: Math.max(...피크).toFixed(1),
      avgCushion: avg(쿠션),
      avgCycle: avg(사이클),
    };
  })() : null;

  /* ── 렌더링 ── */
  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsReady((s) => ({ ...s, xlsx: true }))}
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"
        strategy="afterInteractive"
        onLoad={() => setScriptsReady((s) => ({ ...s, chart: true }))}
      />

      <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: "'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif", color: '#1e293b' }}>
        {/* ── 헤더 ── */}
        <header
          style={{
            background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
            color: '#ffffff',
            padding: '24px 32px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, letterSpacing: '-0.5px' }}>
            사출성형 숏트 데이터 분석 대시보드
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '13px', opacity: 0.85 }}>
            Injection Molding Shot Data Analytics &amp; AI Insight
          </p>
        </header>

        <main style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
          {/* ── 파일 업로드 ── */}
          <section
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            style={{
              border: `2px dashed ${dragOver ? '#3b82f6' : '#cbd5e1'}`,
              borderRadius: 12,
              padding: '40px 20px',
              textAlign: 'center',
              background: dragOver ? '#eff6ff' : '#ffffff',
              marginBottom: 24,
              transition: 'all 0.2s ease',
              cursor: 'pointer',
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.txt,.xlsx,.xls"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) processFile(file);
              }}
            />
            <div style={{ fontSize: 40, marginBottom: 8 }}>📂</div>
            <p style={{ fontSize: 16, fontWeight: 600, color: '#334155', margin: '0 0 4px' }}>
              CSV / TXT / Excel 파일을 드래그하거나 클릭하여 업로드
            </p>
            <p style={{ fontSize: 13, color: '#94a3b8', margin: 0 }}>
              {!allReady ? '라이브러리 로딩 중...' : '지원 형식: .csv, .txt, .xlsx, .xls'}
            </p>
          </section>

          {/* ── 업로드 완료 메시지 ── */}
          {data.length > 0 && (
            <div
              style={{
                background: '#ecfdf5',
                border: '1px solid #86efac',
                borderRadius: 8,
                padding: '12px 20px',
                marginBottom: 24,
                fontSize: 14,
                color: '#166534',
                fontWeight: 600,
              }}
            >
              ✅ 총 {data.length}건의 숏트 데이터가 로드되었습니다 — {fileName}
            </div>
          )}

          {/* ── 핵심 지표 카드 ── */}
          {metrics && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 16,
                marginBottom: 28,
              }}
            >
              {[
                { label: '총 숏트 수', value: metrics.total.toLocaleString(), unit: '건', color: '#3b82f6', icon: '🔢' },
                { label: '정상 판정률', value: metrics.정상율, unit: '%', color: '#22c55e', icon: '✅' },
                { label: '관심 건수', value: metrics.관심건.toLocaleString(), unit: '건', color: '#f59e0b', icon: '⚠️' },
                { label: '시정상 건수', value: metrics.시정상건.toLocaleString(), unit: '건', color: '#ef4444', icon: '🚨' },
                { label: '평균 피크압력', value: metrics.avgPeak, unit: '', color: '#6366f1', icon: '📈' },
                { label: '최대 피크압력', value: metrics.maxPeak, unit: '', color: '#8b5cf6', icon: '🔺' },
                { label: '평균 쿠션', value: metrics.avgCushion, unit: '', color: '#06b6d4', icon: '📏' },
                { label: '평균 사이클', value: metrics.avgCycle, unit: 's', color: '#ec4899', icon: '⏱️' },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    background: '#ffffff',
                    borderRadius: 10,
                    padding: '18px 16px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    borderLeft: `4px solid ${m.color}`,
                  }}
                >
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>
                    {m.icon} {m.label}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: m.color }}>
                    {m.value}
                    <span style={{ fontSize: 13, fontWeight: 400, color: '#94a3b8', marginLeft: 4 }}>
                      {m.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── 차트 영역 ── */}
          {data.length > 0 && (
            <>
              {/* 라인 차트 */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 12,
                  padding: 20,
                  marginBottom: 20,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ height: 360 }}>
                  <canvas ref={lineRef} />
                </div>
              </div>

              {/* 도넛 차트 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: 12,
                    padding: 20,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  }}
                >
                  <div style={{ height: 320 }}>
                    <canvas ref={donut1Ref} />
                  </div>
                </div>
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: 12,
                    padding: 20,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                  }}
                >
                  <div style={{ height: 320 }}>
                    <canvas ref={donut2Ref} />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ── AI 인사이트 ── */}
          {data.length > 0 && (
            <div
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
                borderRadius: 12,
                padding: 28,
                color: '#ffffff',
                boxShadow: '0 4px 16px rgba(30,58,138,0.3)',
                marginBottom: 40,
              }}
            >
              <h2 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700 }}>
                🤖 AI 인사이트 (Gemini)
              </h2>
              {aiLoading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      width: 20,
                      height: 20,
                      border: '3px solid rgba(255,255,255,0.3)',
                      borderTop: '3px solid #ffffff',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                    }}
                  />
                  <span style={{ fontSize: 15 }}>AI 분석 중...</span>
                  <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                </div>
              ) : (
                <div
                  style={{ fontSize: 14, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}
                  dangerouslySetInnerHTML={{
                    __html: aiInsight
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/\n/g, '<br/>'),
                  }}
                />
              )}
            </div>
          )}

          {/* ── 빈 상태 ── */}
          {data.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
              <p style={{ fontSize: 16, fontWeight: 600 }}>데이터를 업로드하면 대시보드가 표시됩니다</p>
              <p style={{ fontSize: 13 }}>CSV, TXT, Excel 파일을 위 영역에 드래그하세요</p>
            </div>
          )}
        </main>

        {/* ── 푸터 ── */}
        <footer
          style={{
            textAlign: 'center',
            padding: '20px 16px',
            fontSize: 12,
            color: '#94a3b8',
            borderTop: '1px solid #e2e8f0',
          }}
        >
          사출성형 숏트 데이터 분석 대시보드 &copy; 2026
        </footer>
      </div>
    </>
  );
}
