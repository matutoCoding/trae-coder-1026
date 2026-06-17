import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Search, Plus, MapPin, Droplets, User, Ruler } from 'lucide-react';
import type { Block } from '@/types';

const STATUS_MAP: Record<Block['status'], { label: string; color: string; progress: number }> = {
  planned: { label: '计划中', color: '#6B7280', progress: 20 },
  surveying: { label: '调查中', color: '#00E5CC', progress: 40 },
  sampled: { label: '已取样', color: '#1A6FB5', progress: 60 },
  evaluated: { label: '已评估', color: '#F0B429', progress: 80 },
  completed: { label: '已完成', color: '#22C55E', progress: 100 },
};

export default function Blocks() {
  const { blocks } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');

  const regions = Array.from(new Set(blocks.map((b) => b.region)));

  const filtered = blocks.filter((b) => {
    if (search && !b.name.includes(search) && !b.code.includes(search)) return false;
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (regionFilter !== 'all' && b.region !== regionFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">调查区块</h1>
            <p className="mt-1 text-sm text-gray-400">管理和追踪深海勘查区块的调查进度</p>
          </div>
          <Link
            to="/blocks/new"
            className="flex items-center gap-2 rounded-lg bg-[#00E5CC] px-4 py-2 font-medium text-[#0A1628] transition hover:brightness-110"
          >
            <Plus size={18} />
            新建区块
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索区块名称或编号..."
              className="w-full rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] py-2 pl-9 pr-3 text-sm text-white placeholder-gray-500 outline-none focus:border-[#00E5CC]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] px-3 py-2 text-sm text-white outline-none focus:border-[#00E5CC]"
          >
            <option value="all">全部状态</option>
            <option value="planned">计划中</option>
            <option value="surveying">调查中</option>
            <option value="sampled">已取样</option>
            <option value="evaluated">已评估</option>
            <option value="completed">已完成</option>
          </select>
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] px-3 py-2 text-sm text-white outline-none focus:border-[#00E5CC]"
          >
            <option value="all">全部区域</option>
            {regions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((block) => {
            const st = STATUS_MAP[block.status];
            return (
              <Link
                key={block.id}
                to={`/blocks/${block.id}`}
                className="group rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5 transition hover:border-[#00E5CC]/50"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-[#00E5CC] transition">{block.name}</h3>
                    <span className="text-xs text-gray-500">{block.code}</span>
                  </div>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs font-medium"
                    style={{ backgroundColor: `${st.color}20`, color: st.color }}
                  >
                    {st.label}
                  </span>
                </div>

                <div className="mb-3 grid grid-cols-2 gap-2 text-sm text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Ruler size={14} className="text-[#00E5CC]" />
                    {block.area.toLocaleString()} {block.areaUnit}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Droplets size={14} className="text-[#00E5CC]" />
                    {block.waterDepth.min}-{block.waterDepth.max}{block.waterDepth.unit}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#00E5CC]" />
                    <span className="truncate">{block.region}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="text-[#00E5CC]" />
                    {block.responsiblePerson}
                  </div>
                </div>

                <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
                  <span>样品: {block.sampleCount}</span>
                  <span>{st.progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#1A3A5C]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${st.progress}%`, backgroundColor: st.color }}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-500">暂无匹配的区块数据</div>
        )}
      </div>
    </div>
  );
}
