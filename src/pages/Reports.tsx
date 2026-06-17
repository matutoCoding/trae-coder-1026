import { useState } from 'react';
import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { FileText, Plus, Loader2 } from 'lucide-react';

const typeLabels: Record<string, string> = {
  exploration: '勘查报告',
  voyage: '航次报告',
  environmental: '环境评估报告',
  resource: '资源评估报告',
};

const typeColors: Record<string, string> = {
  exploration: '#00E5CC',
  voyage: '#3B82F6',
  environmental: '#22C55E',
  resource: '#F0B429',
};

const statusConfig: Record<string, { label: string; color: string; animated?: boolean }> = {
  draft: { label: '草稿', color: '#6B7280' },
  generating: { label: '生成中', color: '#F0B429', animated: true },
  completed: { label: '已完成', color: '#00E5CC' },
};

type ReportType = 'exploration' | 'voyage' | 'environmental' | 'resource';

export default function Reports() {
  const { reports } = useStore();
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  const filtered = reports.filter((r) => {
    if (typeFilter && r.type !== typeFilter) return false;
    if (statusFilter && r.status !== statusFilter) return false;
    return true;
  });

  const selectStyle = {
    backgroundColor: '#0A1628',
    border: '1px solid #1A3A5C',
    color: '#8B9DC3',
    borderRadius: 8,
    padding: '6px 12px',
    fontSize: 14,
    outline: 'none' as const,
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0A1628' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText size={24} style={{ color: '#00E5CC' }} />
          <h1 className="text-2xl font-bold text-white">报告生成</h1>
        </div>
        <Link
          to="/reports/generate"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ backgroundColor: '#00E5CC', color: '#0A1628' }}
        >
          <Plus size={16} />
          生成报告
        </Link>
      </div>

      <div className="flex gap-3 mb-6">
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={selectStyle}>
          <option value="">全部类型</option>
          <option value="exploration">勘查报告</option>
          <option value="voyage">航次报告</option>
          <option value="environmental">环境评估报告</option>
          <option value="resource">资源评估报告</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selectStyle}>
          <option value="">全部状态</option>
          <option value="draft">草稿</option>
          <option value="generating">生成中</option>
          <option value="completed">已完成</option>
        </select>
      </div>

      <div
        className="rounded-xl overflow-hidden border"
        style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#0A1628' }}>
              {['报告标题', '报告类型', '状态', '关联数据', '创建日期', '作者', '操作'].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 font-medium"
                  style={{ color: '#8B9DC3' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-t" style={{ borderColor: '#1A3A5C' }}>
                <td className="px-4 py-3 text-white">{r.title}</td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: typeColors[r.type] + '20',
                      color: typeColors[r.type],
                    }}
                  >
                    {typeLabels[r.type]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: statusConfig[r.status].color + '20',
                      color: statusConfig[r.status].color,
                    }}
                  >
                    {statusConfig[r.status].animated && (
                      <Loader2 size={12} className="animate-spin" />
                    )}
                    {statusConfig[r.status].label}
                  </span>
                </td>
                <td className="px-4 py-3" style={{ color: '#8B9DC3' }}>
                  {r.relatedBlockId && `区块 ${r.relatedBlockId}`}
                  {r.relatedVoyageId && ` / 航次 ${r.relatedVoyageId}`}
                  {r.relatedAssessmentId && ` / 评估 ${r.relatedAssessmentId}`}
                </td>
                <td className="px-4 py-3" style={{ color: '#8B9DC3' }}>{r.createdAt}</td>
                <td className="px-4 py-3" style={{ color: '#8B9DC3' }}>{r.author}</td>
                <td className="px-4 py-3">
                  {r.status === 'completed' && (
                    <Link
                      to={`/reports/${r.id}/preview`}
                      className="text-sm font-medium hover:underline"
                      style={{ color: '#00E5CC' }}
                    >
                      预览
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
