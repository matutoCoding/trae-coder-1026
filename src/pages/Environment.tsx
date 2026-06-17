import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Activity, TrendingUp, TrendingDown, Minus, ShieldAlert } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const BG = '#0A1628';
const CARD = '#0D1F3C';
const BORDER = '#1A3A5C';
const ACCENT = '#00E5CC';
const GOLD = '#F0B429';

const statusColors: Record<string, string> = {
  normal: '#22C55E',
  warning: GOLD,
  critical: '#EF4444',
};

const trendIcons: Record<string, React.ReactNode> = {
  up: <TrendingUp size={14} />,
  down: <TrendingDown size={14} />,
  stable: <Minus size={14} />,
};

export default function Environment() {
  const { environmentParameters } = useStore();
  const [selectedId, setSelectedId] = useState(environmentParameters[0]?.id ?? '');

  const selected = environmentParameters.find((p) => p.id === selectedId);

  return (
    <div style={{ background: BG }} className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">环境基线调查</h1>
        <Link
          to="/"
          className="text-sm px-3 py-1 rounded"
          style={{ color: ACCENT, border: `1px solid ${BORDER}` }}
        >
          返回首页
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {environmentParameters.map((param) => (
          <div
            key={param.id}
            onClick={() => setSelectedId(param.id)}
            className="rounded-lg p-4 cursor-pointer transition-all"
            style={{
              background: selectedId === param.id ? `${ACCENT}10` : CARD,
              border: `1px solid ${selectedId === param.id ? ACCENT : BORDER}`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">{param.name}</span>
              <div className="flex items-center gap-1">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: statusColors[param.status] }}
                />
                <span className="text-xs" style={{ color: statusColors[param.status] }}>
                  {param.status === 'normal' ? '正常' : param.status === 'warning' ? '预警' : '报警'}
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-2xl font-bold text-white">{param.value}</span>
                <span className="text-xs ml-1" style={{ color: '#8BA4C4' }}>{param.unit}</span>
              </div>
              <div className="flex items-center gap-1" style={{ color: trendIcons[param.trend] ? ACCENT : '#8BA4C4' }}>
                {trendIcons[param.trend]}
              </div>
            </div>
            <div className="mt-2 text-xs" style={{ color: '#8BA4C4' }}>
              阈值: {param.threshold} {param.unit}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="rounded-lg p-5"
          style={{ background: CARD, border: `1px solid ${BORDER}` }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity size={18} color={ACCENT} />
              <span className="text-white font-semibold">{selected.name} — 历史趋势</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: statusColors[selected.status] }}
              />
              <span className="text-xs" style={{ color: '#8BA4C4' }}>
                当前: {selected.value} {selected.unit}
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={selected.history} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
              <XAxis
                dataKey="date"
                tick={{ fill: '#8BA4C4', fontSize: 11 }}
              />
              <YAxis
                tick={{ fill: '#8BA4C4', fontSize: 11 }}
                domain={['dataMin - 1', 'dataMax + 1']}
              />
              <Tooltip
                contentStyle={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8 }}
                labelStyle={{ color: '#8BA4C4' }}
                itemStyle={{ color: ACCENT }}
                formatter={(value: number) => [`${value} ${selected.unit}`, selected.name]}
              />
              <ReferenceLine
                y={selected.threshold}
                stroke="#EF4444"
                strokeDasharray="6 3"
                label={{
                  value: `阈值 ${selected.threshold}`,
                  position: 'right',
                  fill: '#EF4444',
                  fontSize: 11,
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={ACCENT}
                strokeWidth={2}
                dot={{ fill: ACCENT, r: 3 }}
                activeDot={{ r: 5, fill: ACCENT }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
