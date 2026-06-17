import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Search, Plus, Eye, FlaskConical } from 'lucide-react';

const TYPE_MAP: Record<string, { label: string; color: string }> = {
  polymetallic_nodule: { label: '多金属结核', color: '#00E5CC' },
  sulfide: { label: '多金属硫化物', color: '#F0B429' },
  cobalt_crust: { label: '富钴结壳', color: '#A855F7' },
  sediment: { label: '沉积物', color: '#6B7280' },
};

export default function Sampling() {
  const { samples, blocks, voyages } = useStore();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [blockFilter, setBlockFilter] = useState('');

  const filtered = samples.filter((s) => {
    if (search && !s.code.toLowerCase().includes(search.toLowerCase()) && !s.description.includes(search)) return false;
    if (typeFilter && s.type !== typeFilter) return false;
    if (blockFilter && s.blockId !== blockFilter) return false;
    return true;
  });

  const getBlockName = (id: string) => blocks.find((b) => b.id === id)?.name ?? '-';
  const getVoyageName = (id: string) => voyages.find((v) => v.id === id)?.name ?? '-';

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">海底取样</h1>
        <Link
          to="/sampling/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00E5CC] text-[#0A1628] font-semibold hover:opacity-90 transition"
        >
          <Plus size={18} />
          新建取样
        </Link>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索样品编号或描述"
            className="pl-9 pr-4 py-2 rounded-lg bg-[#0D1F3C] border border-[#1A3A5C] text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5CC] w-64"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-[#0D1F3C] border border-[#1A3A5C] text-white focus:outline-none focus:border-[#00E5CC]"
        >
          <option value="">全部类型</option>
          <option value="polymetallic_nodule">多金属结核</option>
          <option value="sulfide">多金属硫化物</option>
          <option value="cobalt_crust">富钴结壳</option>
          <option value="sediment">沉积物</option>
        </select>
        <select
          value={blockFilter}
          onChange={(e) => setBlockFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-[#0D1F3C] border border-[#1A3A5C] text-white focus:outline-none focus:border-[#00E5CC]"
        >
          <option value="">全部区块</option>
          {blocks.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1A3A5C] text-gray-400">
              <th className="text-left px-4 py-3">样品编号</th>
              <th className="text-left px-4 py-3">类型</th>
              <th className="text-left px-4 py-3">位置</th>
              <th className="text-left px-4 py-3">深度</th>
              <th className="text-left px-4 py-3">重量</th>
              <th className="text-left px-4 py-3">采样日期</th>
              <th className="text-left px-4 py-3">分析状态</th>
              <th className="text-left px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const t = TYPE_MAP[s.type];
              return (
                <tr key={s.id} className="border-b border-[#1A3A5C]/50 hover:bg-[#0D1F3C]/80">
                  <td className="px-4 py-3 text-white font-mono">{s.code}</td>
                  <td className="px-4 py-3">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ backgroundColor: t.color + '22', color: t.color, border: `1px solid ${t.color}44` }}
                    >
                      {t.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300 text-xs">
                    {s.location.lat.toFixed(2)}, {s.location.lng.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-gray-300">{s.location.depth}m</td>
                  <td className="px-4 py-3 text-gray-300">{s.weight}{s.weightUnit}</td>
                  <td className="px-4 py-3 text-gray-300">{s.samplingDate}</td>
                  <td className="px-4 py-3">
                    {s.analysis ? (
                      <span className="text-[#00E5CC]">已分析</span>
                    ) : (
                      <span className="text-gray-500">未分析</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link to={`/sampling/${s.id}`} className="text-[#00E5CC] hover:underline flex items-center gap-1">
                        <Eye size={14} /> 查看
                      </Link>
                      {s.analysis && (
                        <Link to={`/sampling/${s.id}/analysis`} className="text-[#F0B429] hover:underline flex items-center gap-1">
                          <FlaskConical size={14} /> 分析
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-gray-500">暂无取样数据</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
