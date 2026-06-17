import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Thermometer, Droplets, MapPin, Calendar, ArrowDownCircle } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const BG = '#0A1628';
const CARD = '#0D1F3C';
const BORDER = '#1A3A5C';
const ACCENT = '#00E5CC';
const GOLD = '#F0B429';

export default function CTD() {
  const { ctdStations } = useStore();
  const [selectedId, setSelectedId] = useState(ctdStations[0]?.id ?? '');

  const selected = ctdStations.find((s) => s.id === selectedId);

  const tempData = selected
    ? [...selected.data].reverse().map((d) => ({ depth: d.depth, temperature: d.temperature }))
    : [];

  const salData = selected
    ? [...selected.data].reverse().map((d) => ({ depth: d.depth, salinity: d.salinity }))
    : [];

  return (
    <div style={{ background: BG }} className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">温盐深数据(CTD)</h1>
        <Link
          to="/"
          className="text-sm px-3 py-1 rounded"
          style={{ color: ACCENT, border: `1px solid ${BORDER}` }}
        >
          返回首页
        </Link>
      </div>

      <div className="flex gap-5">
        <div className="w-72 flex-shrink-0 space-y-3">
          <div className="text-sm font-semibold mb-2" style={{ color: '#8BA4C4' }}>站点列表</div>
          {ctdStations.map((station) => (
            <div
              key={station.id}
              onClick={() => setSelectedId(station.id)}
              className="rounded-lg p-3 cursor-pointer transition-all"
              style={{
                background: selectedId === station.id ? `${ACCENT}15` : CARD,
                border: `1px solid ${selectedId === station.id ? ACCENT : BORDER}`,
              }}
            >
              <div className="font-mono text-sm font-bold" style={{ color: ACCENT }}>
                {station.code}
              </div>
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={12} style={{ color: '#8BA4C4' }} />
                <span className="text-xs" style={{ color: '#8BA4C4' }}>
                  {station.location.lat.toFixed(2)}°N, {Math.abs(station.location.lng).toFixed(2)}°W
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <Calendar size={12} style={{ color: '#8BA4C4' }} />
                <span className="text-xs" style={{ color: '#8BA4C4' }}>{station.castDate}</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowDownCircle size={12} style={{ color: GOLD }} />
                <span className="text-xs" style={{ color: GOLD }}>
                  最大深度: {station.maxDepth}m
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 space-y-5">
          {selected && (
            <>
              <div
                className="rounded-lg p-4 flex items-center gap-6"
                style={{ background: CARD, border: `1px solid ${BORDER}` }}
              >
                <div>
                  <div className="text-xs" style={{ color: '#8BA4C4' }}>站点编号</div>
                  <div className="font-mono font-bold" style={{ color: ACCENT }}>{selected.code}</div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: '#8BA4C4' }}>投放日期</div>
                  <div className="text-white">{selected.castDate}</div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: '#8BA4C4' }}>位置</div>
                  <div className="text-white">
                    {selected.location.lat.toFixed(2)}°N, {Math.abs(selected.location.lng).toFixed(2)}°W
                  </div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: '#8BA4C4' }}>最大深度</div>
                  <div className="font-bold" style={{ color: GOLD }}>{selected.maxDepth}m</div>
                </div>
              </div>

              <div
                className="rounded-lg p-5"
                style={{ background: CARD, border: `1px solid ${BORDER}` }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Thermometer size={18} color={ACCENT} />
                  <span className="text-white font-semibold">温度-深度剖面</span>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={tempData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                    <XAxis
                      dataKey="temperature"
                      type="number"
                      domain={['dataMin', 'dataMax']}
                      tick={{ fill: '#8BA4C4', fontSize: 11 }}
                      label={{ value: '温度 (°C)', position: 'bottom', fill: '#8BA4C4', fontSize: 12 }}
                      reversed
                    />
                    <YAxis
                      dataKey="depth"
                      type="number"
                      domain={[0, 'dataMax']}
                      tick={{ fill: '#8BA4C4', fontSize: 11 }}
                      label={{ value: '深度 (m)', angle: -90, position: 'insideLeft', fill: '#8BA4C4', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8 }}
                      labelStyle={{ color: '#8BA4C4' }}
                      itemStyle={{ color: ACCENT }}
                    />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke={ACCENT}
                      dot={false}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div
                className="rounded-lg p-5"
                style={{ background: CARD, border: `1px solid ${BORDER}` }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Droplets size={18} color={GOLD} />
                  <span className="text-white font-semibold">盐度-深度剖面</span>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={salData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                    <XAxis
                      dataKey="salinity"
                      type="number"
                      domain={['dataMin', 'dataMax']}
                      tick={{ fill: '#8BA4C4', fontSize: 11 }}
                      label={{ value: '盐度 (PSU)', position: 'bottom', fill: '#8BA4C4', fontSize: 12 }}
                    />
                    <YAxis
                      dataKey="depth"
                      type="number"
                      domain={[0, 'dataMax']}
                      tick={{ fill: '#8BA4C4', fontSize: 11 }}
                      label={{ value: '深度 (m)', angle: -90, position: 'insideLeft', fill: '#8BA4C4', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8 }}
                      labelStyle={{ color: '#8BA4C4' }}
                      itemStyle={{ color: GOLD }}
                    />
                    <Line
                      type="monotone"
                      dataKey="salinity"
                      stroke={GOLD}
                      dot={false}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
