import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { MapPin, Ship, Cpu, FlaskConical, Anchor, Thermometer, Wrench, CloudRain, Zap } from 'lucide-react';

const typeIcons: Record<string, React.ReactNode> = {
  departure: <Anchor className="w-4 h-4" />,
  arrival: <Anchor className="w-4 h-4" />,
  sampling: <FlaskConical className="w-4 h-4" />,
  measurement: <Thermometer className="w-4 h-4" />,
  equipment: <Wrench className="w-4 h-4" />,
  weather: <CloudRain className="w-4 h-4" />,
  other: <Zap className="w-4 h-4" />,
};

const statusColors: Record<string, string> = {
  online: '#00E5CC',
  deployed: '#1A6FB5',
  offline: '#EF4444',
  maintenance: '#F0B429',
};

const statusLabels: Record<string, string> = {
  online: '在线',
  deployed: '已部署',
  offline: '离线',
  maintenance: '维护中',
};

const sampleTypeLabels: Record<string, string> = {
  polymetallic_nodule: '多金属结核',
  sulfide: '硫化物',
  cobalt_crust: '钴结壳',
  sediment: '沉积物',
};

const sampleTypeColors: Record<string, string> = {
  polymetallic_nodule: '#00E5CC',
  sulfide: '#F0B429',
  cobalt_crust: '#1A6FB5',
  sediment: '#8B5CF6',
};

const monthlyData = [
  { month: '1月', polymetallic_nodule: 12, sulfide: 4, cobalt_crust: 2, sediment: 8 },
  { month: '2月', polymetallic_nodule: 18, sulfide: 6, cobalt_crust: 3, sediment: 10 },
  { month: '3月', polymetallic_nodule: 25, sulfide: 8, cobalt_crust: 5, sediment: 12 },
  { month: '4月', polymetallic_nodule: 32, sulfide: 10, cobalt_crust: 7, sediment: 15 },
  { month: '5月', polymetallic_nodule: 40, sulfide: 14, cobalt_crust: 9, sediment: 18 },
  { month: '6月', polymetallic_nodule: 48, sulfide: 18, cobalt_crust: 12, sediment: 22 },
];

export default function Dashboard() {
  const { blocks, voyages, samples, equipment } = useStore();

  const ongoingVoyages = voyages.filter((v) => v.status === 'ongoing');
  const onlineCount = equipment.filter((e) => e.status === 'online' || e.status === 'deployed').length;
  const onlinePct = equipment.length > 0 ? Math.round((onlineCount / equipment.length) * 100) : 0;

  const statusData = Object.entries(
    equipment.reduce<Record<string, number>>((acc, e) => {
      acc[e.status] = (acc[e.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const recentLogs = ongoingVoyages
    .flatMap((v) => v.logs)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, 5);

  const recentSamples = [...samples]
    .sort((a, b) => b.samplingDate.localeCompare(a.samplingDate))
    .slice(0, 5);

  const statCards = [
    { label: '勘查区块', value: blocks.length, icon: <MapPin className="w-6 h-6" />, color: '#00E5CC' },
    { label: '活跃航次', value: ongoingVoyages.length, icon: <Ship className="w-6 h-6" />, color: '#1A6FB5' },
    { label: '设备在线', value: `${onlinePct}%`, icon: <Cpu className="w-6 h-6" />, color: '#F0B429' },
    { label: '样品总数', value: samples.length, icon: <FlaskConical className="w-6 h-6" />, color: '#8B5CF6' },
  ];

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ background: '#0A1628' }}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-[#1A3A5C] p-4 flex items-center gap-4 transition-shadow hover:shadow-[0_0_20px_rgba(0,229,204,0.15)]"
            style={{ background: '#0D1F3C', borderLeft: `3px solid ${s.color}` }}
          >
            <div className="p-3 rounded-lg" style={{ background: `${s.color}15`, color: s.color, boxShadow: `0 0 12px ${s.color}40` }}>
              {s.icon}
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#1A3A5C] p-5" style={{ background: '#0D1F3C' }}>
          <h2 className="text-lg font-semibold text-[#00E5CC] mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>航次动态</h2>
          <div className="space-y-4">
            {recentLogs.length === 0 && <div className="text-gray-500 text-sm">暂无动态</div>}
            {recentLogs.map((log, i) => (
              <div key={log.id} className="flex gap-3 items-start">
                <div className="flex flex-col items-center">
                  <div className="p-1.5 rounded-full text-[#00E5CC]" style={{ background: '#00E5CC20' }}>
                    {typeIcons[log.type] || typeIcons.other}
                  </div>
                  {i < recentLogs.length - 1 && <div className="w-px flex-1 mt-1 bg-[#1A3A5C]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">{log.timestamp}</div>
                  <div className="text-sm text-gray-200">{log.content}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{log.author}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#1A3A5C] p-5" style={{ background: '#0D1F3C' }}>
          <h2 className="text-lg font-semibold text-[#00E5CC] mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>设备状态</h2>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={statusData} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} stroke="none">
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={statusColors[entry.name] || '#666'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#0D1F3C', border: '1px solid #1A3A5C', borderRadius: 8, color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {statusData.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full" style={{ background: statusColors[s.name] }} />
                  <span className="text-gray-400">{statusLabels[s.name] || s.name}</span>
                  <span className="text-white font-medium ml-auto">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#1A3A5C] p-5" style={{ background: '#0D1F3C' }}>
          <h2 className="text-lg font-semibold text-[#00E5CC] mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>取样统计</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A3A5C" />
              <XAxis dataKey="month" stroke="#4A5568" tick={{ fill: '#718096', fontSize: 12 }} />
              <YAxis stroke="#4A5568" tick={{ fill: '#718096', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#0D1F3C', border: '1px solid #1A3A5C', borderRadius: 8, color: '#fff' }} />
              {Object.entries(sampleTypeColors).map(([key, color]) => (
                <Area key={key} type="monotone" dataKey={key} name={sampleTypeLabels[key]} stroke={color} fill={`${color}30`} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-[#1A3A5C] p-5" style={{ background: '#0D1F3C' }}>
          <h2 className="text-lg font-semibold text-[#00E5CC] mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>最近取样</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-[#1A3A5C]">
                  <th className="text-left py-2 font-medium">编号</th>
                  <th className="text-left py-2 font-medium">类型</th>
                  <th className="text-left py-2 font-medium">区块</th>
                  <th className="text-left py-2 font-medium">重量</th>
                  <th className="text-left py-2 font-medium">日期</th>
                </tr>
              </thead>
              <tbody>
                {recentSamples.map((s) => {
                  const block = blocks.find((b) => b.id === s.blockId);
                  return (
                    <tr key={s.id} className="border-b border-[#1A3A5C]/50 hover:bg-[#1A3A5C]/20">
                      <td className="py-2 text-[#00E5CC]">
                        <Link to={`/samples/${s.id}`} className="hover:underline">{s.code}</Link>
                      </td>
                      <td className="py-2 text-gray-300">{sampleTypeLabels[s.type]}</td>
                      <td className="py-2 text-gray-400">{block?.code || '-'}</td>
                      <td className="py-2 text-gray-300">{s.weight}{s.weightUnit}</td>
                      <td className="py-2 text-gray-400">{s.samplingDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
