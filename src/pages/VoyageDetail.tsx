import { useState } from 'react';
import { useStore } from '@/store';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Ship, User, Users, Calendar, MapPin,
  CheckCircle2, Clock, Circle, Anchor, Cpu, FileText, Activity, Cloud,
} from 'lucide-react';

const voyageStatusConfig: Record<string, { label: string; color: string; pulse?: boolean }> = {
  planned: { label: '计划中', color: 'bg-gray-500/20 text-gray-400' },
  ongoing: { label: '进行中', color: 'bg-[#00E5CC]/20 text-[#00E5CC]', pulse: true },
  completed: { label: '已完成', color: 'bg-[#22C55E]/20 text-[#22C55E]' },
  cancelled: { label: '已取消', color: 'bg-[#EF4444]/20 text-[#EF4444]' },
};

const taskStatusConfig: Record<string, { icon: typeof CheckCircle2; color: string }> = {
  completed: { icon: CheckCircle2, color: 'text-[#22C55E]' },
  in_progress: { icon: Activity, color: 'text-[#00E5CC]' },
  pending: { icon: Circle, color: 'text-gray-500' },
};

const logTypeIcons: Record<string, typeof Anchor> = {
  departure: Anchor,
  arrival: MapPin,
  sampling: Cpu,
  measurement: Activity,
  equipment: Cpu,
  weather: Cloud,
  other: FileText,
};

const tabs = ['任务', '设备', '日志'] as const;
type TabKey = (typeof tabs)[number];

export default function VoyageDetail() {
  const { id } = useParams();
  const { voyages, blocks, equipment } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>('任务');

  const voyage = voyages.find((v) => v.id === id);
  if (!voyage) {
    return (
      <div className="min-h-screen bg-[#0A1628] flex items-center justify-center text-gray-500">
        航次不存在
      </div>
    );
  }

  const block = blocks.find((b) => b.id === voyage.blockId);
  const st = voyageStatusConfig[voyage.status];
  const completedTasks = voyage.tasks.filter((t) => t.status === 'completed').length;
  const totalTasks = voyage.tasks.length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const voyageEquipment = equipment.filter((e) => voyage.equipment.includes(e.id));

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <Link
        to="/voyages"
        className="mb-4 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#00E5CC] transition-colors"
      >
        <ArrowLeft size={16} />
        返回航次列表
      </Link>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <span className="font-mono text-lg text-[#00E5CC]">{voyage.code}</span>
        <h1 className="text-2xl font-bold text-white">{voyage.name}</h1>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${st.color}`}>
          {st.pulse && (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5CC] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5CC]" />
            </span>
          )}
          {st.label}
        </span>
        <span className="flex items-center gap-1 text-gray-300">
          <Ship size={16} />
          {voyage.vessel}
        </span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-4">
          <div className="mb-1 text-xs text-gray-500">关联区块</div>
          {block ? (
            <Link to={`/blocks/${block.id}`} className="text-[#F0B429] hover:underline">{block.code} - {block.name}</Link>
          ) : (
            <span className="text-gray-400">-</span>
          )}
        </div>
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-4">
          <div className="mb-1 text-xs text-gray-500">船长</div>
          <div className="flex items-center gap-1 text-white"><User size={14} />{voyage.captain}</div>
        </div>
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-4">
          <div className="mb-1 text-xs text-gray-500">船员</div>
          <div className="flex items-center gap-1 text-white"><Users size={14} />{voyage.crew.join('、')}</div>
        </div>
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-4">
          <div className="mb-1 text-xs text-gray-500">时间范围</div>
          <div className="flex items-center gap-1 text-white"><Calendar size={14} />{voyage.startDate} ~ {voyage.endDate}</div>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-4">
        <div className="flex gap-1 rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                activeTab === tab ? 'bg-[#00E5CC] text-[#0A1628]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex-1 flex items-center gap-3">
          <span className="text-xs text-gray-400">任务进度</span>
          <div className="h-2 flex-1 rounded-full bg-[#1A3A5C]">
            <div
              className="h-full rounded-full bg-[#00E5CC] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-[#00E5CC]">{completedTasks}/{totalTasks}</span>
        </div>
      </div>

      <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-4">
        {activeTab === '任务' && (
          <div className="space-y-2">
            {voyage.tasks.map((task) => {
              const ts = taskStatusConfig[task.status];
              const Icon = ts.icon;
              return (
                <div key={task.id} className="flex items-center gap-3 rounded-lg border border-[#1A3A5C]/50 p-3">
                  <Icon size={16} className={ts.color} />
                  <span className="flex-1 text-sm text-white">{task.name}</span>
                  <span className="text-xs text-gray-400">{task.assignee}</span>
                </div>
              );
            })}
            {voyage.tasks.length === 0 && <div className="py-8 text-center text-gray-500">暂无任务</div>}
          </div>
        )}

        {activeTab === '设备' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {voyageEquipment.map((eq) => (
              <div key={eq.id} className="rounded-lg border border-[#1A3A5C]/50 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Cpu size={16} className="text-[#00E5CC]" />
                  <span className="text-sm font-medium text-white">{eq.name}</span>
                </div>
                <div className="mb-1 font-mono text-xs text-gray-400">{eq.code}</div>
                <div className="text-xs text-gray-500">{eq.type.toUpperCase()}</div>
              </div>
            ))}
            {voyageEquipment.length === 0 && <div className="py-8 text-center text-gray-500 col-span-full">暂无设备</div>}
          </div>
        )}

        {activeTab === '日志' && (
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-[#1A3A5C]" />
            <div className="space-y-4">
              {voyage.logs.map((log) => {
                const LogIcon = logTypeIcons[log.type] || FileText;
                return (
                  <div key={log.id} className="relative">
                    <div className="absolute -left-6 top-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#0D1F3C] border border-[#1A3A5C]">
                      <LogIcon size={14} className="text-[#00E5CC]" />
                    </div>
                    <div className="ml-2 rounded-lg border border-[#1A3A5C]/50 p-3">
                      <div className="mb-1 flex items-center gap-2 text-xs text-gray-500">
                        <Clock size={10} />
                        {log.timestamp}
                        <span className="text-gray-600">|</span>
                        {log.author}
                      </div>
                      <div className="text-sm text-gray-300">{log.content}</div>
                    </div>
                  </div>
                );
              })}
              {voyage.logs.length === 0 && <div className="py-8 text-center text-gray-500">暂无日志</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
