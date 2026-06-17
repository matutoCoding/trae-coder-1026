import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Search, Filter, Wrench, Eye, Circle } from 'lucide-react';

const typeLabels: Record<string, string> = {
  rov: 'ROV', ctd: 'CTD', grab: '取样器', corer: '取心器',
  multi_beam: '多波束', side_scan: '侧扫', other: '其他',
};

const statusConfig: Record<string, { label: string; color: string }> = {
  online: { label: '在线', color: '#00E5CC' },
  deployed: { label: '部署中', color: '#1A6FB5' },
  offline: { label: '离线', color: '#EF4444' },
  maintenance: { label: '维护中', color: '#F0B429' },
};

export default function Equipment() {
  const { equipment } = useStore();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = equipment.filter((e) => {
    if (search && !e.name.includes(search) && !e.code.includes(search)) return false;
    if (typeFilter !== 'all' && e.type !== typeFilter) return false;
    if (statusFilter !== 'all' && e.status !== statusFilter) return false;
    return true;
  });

  const statusCounts = equipment.reduce<Record<string, number>>((acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  }, {});

  const getDaysRemaining = (next: string) =>
    Math.ceil((new Date(next).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen p-6" style={{ background: '#0A1628' }}>
      <h1 className="text-2xl font-bold mb-6" style={{ color: '#E0F0FF' }}>设备管理</h1>

      <div className="flex flex-wrap gap-3 mb-4">
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm"
            style={{ background: '#0D1F3C', border: '1px solid #1A3A5C', color: cfg.color }}>
            <Circle size={8} fill={cfg.color} stroke={cfg.color} />
            {cfg.label}: {statusCounts[key] || 0}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <Search size={16} style={{ color: '#5A8AAF' }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索设备名称/编号"
            className="bg-transparent outline-none text-sm w-44"
            style={{ color: '#E0F0FF' }} />
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <Filter size={16} style={{ color: '#5A8AAF' }} />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-transparent outline-none text-sm"
            style={{ color: '#E0F0FF' }}>
            <option value="all" style={{ background: '#0D1F3C' }}>全部类型</option>
            {Object.entries(typeLabels).map(([k, v]) => (
              <option key={k} value={k} style={{ background: '#0D1F3C' }}>{v}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent outline-none text-sm"
            style={{ color: '#E0F0FF' }}>
            <option value="all" style={{ background: '#0D1F3C' }}>全部状态</option>
            {Object.entries(statusConfig).map(([k, v]) => (
              <option key={k} value={k} style={{ background: '#0D1F3C' }}>{v.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((eq) => {
          const cfg = statusConfig[eq.status];
          const days = getDaysRemaining(eq.nextMaintenance);
          const specs = Object.entries(eq.specifications).slice(0, 3);
          return (
            <div key={eq.id} className="rounded-xl p-4 transition-transform hover:scale-[1.02]"
              style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    {eq.status === 'online' && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                        style={{ background: cfg.color }} />
                    )}
                    <span className="relative inline-flex rounded-full h-3 w-3"
                      style={{ background: cfg.color }} />
                  </span>
                  <span className="text-xs font-medium" style={{ color: cfg.color }}>{cfg.label}</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: '#1A3A5C', color: '#00E5CC' }}>
                  {typeLabels[eq.type]}
                </span>
              </div>

              <h3 className="font-semibold mb-1" style={{ color: '#E0F0FF' }}>{eq.name}</h3>
              <p className="text-xs mb-3" style={{ color: '#5A8AAF' }}>{eq.code}</p>

              {eq.currentVoyage && (
                <div className="text-xs px-2 py-1 rounded mb-3"
                  style={{ background: '#1A6FB520', color: '#1A6FB5', border: '1px solid #1A6FB540' }}>
                  当前航次: {eq.currentVoyage}
                </div>
              )}

              <div className="space-y-1 mb-3">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span style={{ color: '#5A8AAF' }}>{k}</span>
                    <span style={{ color: '#B0D0F0' }}>{v}</span>
                  </div>
                ))}
              </div>

              <div className="text-xs mb-3" style={{ color: days <= 30 ? '#F0B429' : '#5A8AAF' }}>
                下次维护: {eq.nextMaintenance}
                <span className="ml-2 font-medium"
                  style={{ color: days <= 0 ? '#EF4444' : days <= 30 ? '#F0B429' : '#00E5CC' }}>
                  ({days > 0 ? `${days}天` : '已逾期'})
                </span>
              </div>

              <div className="flex gap-2 pt-2" style={{ borderTop: '1px solid #1A3A5C' }}>
                <Link to={`/equipment/${eq.id}`} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg hover:opacity-80"
                  style={{ background: '#1A3A5C', color: '#00E5CC' }}>
                  <Eye size={12} /> 详情
                </Link>
                <Link to={`/maintenance`} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg hover:opacity-80"
                  style={{ background: '#F0B42920', color: '#F0B429' }}>
                  <Wrench size={12} /> 维护
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
