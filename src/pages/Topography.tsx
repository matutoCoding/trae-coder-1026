import { useMemo } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Mountain, Grid3X3, Ruler, Target } from 'lucide-react';

const BG = '#0A1628';
const CARD = '#0D1F3C';
const BORDER = '#1A3A5C';
const ACCENT = '#00E5CC';
const GOLD = '#F0B429';

function depthToColor(depth: number, minD: number, maxD: number): string {
  const t = (depth - minD) / (maxD - minD);
  const r = Math.round(0 + t * (10 - 0));
  const g = Math.round(229 + t * (22 - 229));
  const b = Math.round(204 + t * (40 - 204));
  return `rgb(${r},${g},${b})`;
}

const surveyLines = [
  { id: 'L-001', start: '11.50°N 153.20°W', end: '11.35°N 153.05°W', length: '28.5 km', coverage: '98.2%' },
  { id: 'L-002', start: '11.35°N 153.05°W', end: '11.20°N 152.90°W', length: '25.1 km', coverage: '97.8%' },
  { id: 'L-003', start: '11.50°N 152.80°W', end: '11.35°N 152.65°W', length: '26.7 km', coverage: '96.5%' },
  { id: 'L-004', start: '11.20°N 153.20°W', end: '11.05°N 153.05°W', length: '24.3 km', coverage: '99.1%' },
  { id: 'L-005', start: '11.05°N 153.05°W', end: '10.90°N 152.90°W', length: '27.9 km', coverage: '95.4%' },
];

export default function Topography() {
  const { blocks } = useStore();

  const terrainData = useMemo(() => {
    const cols = 16;
    const rows = 12;
    const grid: number[][] = [];
    let minD = Infinity;
    let maxD = -Infinity;
    for (let y = 0; y < rows; y++) {
      const row: number[] = [];
      for (let x = 0; x < cols; x++) {
        const d = 4000 + Math.sin(x / 3) * Math.cos(y / 2) * 800 + Math.random() * 200;
        row.push(d);
        if (d < minD) minD = d;
        if (d > maxD) maxD = d;
      }
      grid.push(row);
    }
    return { grid, minD, maxD, cols, rows };
  }, []);

  const stats = [
    { label: '测线总数', value: '24', icon: <Grid3X3 size={20} color={ACCENT} /> },
    { label: '覆盖面积', value: '68,500 km²', icon: <Mountain size={20} color={ACCENT} /> },
    { label: '测深精度', value: '±0.2%', icon: <Target size={20} color={ACCENT} /> },
  ];

  return (
    <div style={{ background: BG }} className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">海底地形测量</h1>
        <Link
          to="/"
          className="text-sm px-3 py-1 rounded"
          style={{ color: ACCENT, border: `1px solid ${BORDER}` }}
        >
          返回首页
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg p-4 flex items-center gap-3"
            style={{ background: CARD, border: `1px solid ${BORDER}` }}
          >
            <div className="rounded-lg p-2" style={{ background: `${ACCENT}15` }}>
              {s.icon}
            </div>
            <div>
              <div className="text-xs" style={{ color: '#8BA4C4' }}>{s.label}</div>
              <div className="text-xl font-bold text-white">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-lg p-5 mb-6"
        style={{ background: CARD, border: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Mountain size={18} color={ACCENT} />
            <span className="text-white font-semibold">海底地形可视化</span>
          </div>
          <span className="text-xs" style={{ color: '#8BA4C4' }}>
            {terrainData.minD.toFixed(0)}m — {terrainData.maxD.toFixed(0)}m
          </span>
        </div>
        <div className="flex gap-4">
          <div
            className="grid gap-px flex-1"
            style={{
              gridTemplateColumns: `repeat(${terrainData.cols}, 1fr)`,
              aspectRatio: `${terrainData.cols}/${terrainData.rows}`,
            }}
          >
            {terrainData.grid.flat().map((depth, i) => (
              <div
                key={i}
                className="rounded-sm"
                style={{
                  background: depthToColor(depth, terrainData.minD, terrainData.maxD),
                  aspectRatio: '1',
                }}
              />
            ))}
          </div>
          <div className="flex flex-col items-center justify-between py-1" style={{ width: 40 }}>
            <span className="text-xs text-white">{terrainData.minD.toFixed(0)}m</span>
            <div
              className="flex-1 w-3 rounded-full mx-2"
              style={{
                background: `linear-gradient(to bottom, ${ACCENT}, #1A6FB5, ${BG})`,
              }}
            />
            <span className="text-xs text-white">{terrainData.maxD.toFixed(0)}m</span>
            <span className="text-xs mt-1" style={{ color: '#8BA4C4' }}>深度</span>
          </div>
        </div>
      </div>

      <div
        className="rounded-lg p-5"
        style={{ background: CARD, border: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Ruler size={18} color={GOLD} />
          <span className="text-white font-semibold">测线数据统计</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {['测线编号', '起始坐标', '终止坐标', '测线长度', '覆盖率'].map((h) => (
                  <th
                    key={h}
                    className="text-left py-2 px-3 font-medium"
                    style={{ color: '#8BA4C4' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {surveyLines.map((line) => (
                <tr key={line.id} style={{ borderBottom: `1px solid ${BORDER}30` }}>
                  <td className="py-2 px-3 font-mono" style={{ color: ACCENT }}>{line.id}</td>
                  <td className="py-2 px-3 text-white">{line.start}</td>
                  <td className="py-2 px-3 text-white">{line.end}</td>
                  <td className="py-2 px-3 text-white">{line.length}</td>
                  <td className="py-2 px-3">
                    <span style={{ color: parseFloat(line.coverage) > 97 ? ACCENT : GOLD }}>
                      {line.coverage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
