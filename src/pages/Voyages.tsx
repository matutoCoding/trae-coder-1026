import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Search, Plus, Ship, Calendar, Eye } from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; pulse?: boolean }> = {
  planned: { label: '计划中', color: 'bg-gray-500/20 text-gray-400' },
  ongoing: { label: '进行中', color: 'bg-[#00E5CC]/20 text-[#00E5CC]', pulse: true },
  completed: { label: '已完成', color: 'bg-[#22C55E]/20 text-[#22C55E]' },
  cancelled: { label: '已取消', color: 'bg-[#EF4444]/20 text-[#EF4444]' },
};

const statusFilters = [
  { value: 'all', label: '全部' },
  { value: 'planned', label: '计划中' },
  { value: 'ongoing', label: '进行中' },
  { value: 'completed', label: '已完成' },
  { value: 'cancelled', label: '已取消' },
];

export default function Voyages() {
  const { voyages, blocks } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = voyages.filter((v) => {
    const matchSearch =
      v.code.toLowerCase().includes(search.toLowerCase()) ||
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.vessel.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || v.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const getBlockName = (blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    return block ? block.code : blockId;
  };

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">航次计划</h1>
        <Link
          to="/voyages/new"
          className="flex items-center gap-2 rounded-lg bg-[#00E5CC] px-4 py-2 text-sm font-medium text-[#0A1628] hover:bg-[#00E5CC]/90 transition-colors"
        >
          <Plus size={16} />
          新建航次
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索航次编号、名称、调查船..."
            className="w-full rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] py-2 pl-9 pr-3 text-sm text-white placeholder-gray-500 outline-none focus:border-[#00E5CC]"
          />
        </div>
        <div className="flex gap-1 rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] p-1">
          {statusFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === f.value
                  ? 'bg-[#00E5CC] text-[#0A1628]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#1A3A5C] bg-[#0D1F3C]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1A3A5C] text-left text-xs font-medium text-gray-400">
              <th className="px-4 py-3">航次编号</th>
              <th className="px-4 py-3">航次名称</th>
              <th className="px-4 py-3">关联区块</th>
              <th className="px-4 py-3">调查船</th>
              <th className="px-4 py-3">时间范围</th>
              <th className="px-4 py-3">状态</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => {
              const st = statusConfig[v.status];
              return (
                <tr
                  key={v.id}
                  className="border-b border-[#1A3A5C]/50 text-sm transition-colors hover:bg-[#1A3A5C]/20"
                >
                  <td className="px-4 py-3 font-mono text-[#00E5CC]">{v.code}</td>
                  <td className="px-4 py-3 text-white">{v.name}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F0B429]/15 px-2 py-0.5 text-xs text-[#F0B429]">
                      <Ship size={10} />
                      {getBlockName(v.blockId)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300">{v.vessel}</td>
                  <td className="px-4 py-3 text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {v.startDate} ~ {v.endDate}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${st.color}`}
                    >
                      {st.pulse && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5CC] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5CC]" />
                        </span>
                      )}
                      {st.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/voyages/${v.id}`}
                      className="inline-flex items-center gap-1 text-[#00E5CC] hover:text-[#00E5CC]/80 transition-colors"
                    >
                      <Eye size={14} />
                      查看
                    </Link>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                  暂无航次数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
