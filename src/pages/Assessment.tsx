import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Plus, FileSearch } from 'lucide-react';

const methodLabels: Record<string, string> = {
  volumetric: '体积法',
  geostatistical: '地质统计法',
  analogue: '类比法',
};

const confidenceColors: Record<string, string> = {
  high: '#22C55E',
  medium: '#F0B429',
  low: '#EF4444',
};

const confidenceLabels: Record<string, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

const statusConfig: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: '#6B7280' },
  reviewing: { label: '审核中', color: '#F0B429' },
  approved: { label: '已批准', color: '#00E5CC' },
};

export default function Assessment() {
  const { assessments, blocks } = useStore();

  const getBlockName = (blockId: string) => {
    const block = blocks.find((b) => b.id === blockId);
    return block?.name ?? blockId;
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0A1628' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileSearch size={24} style={{ color: '#00E5CC' }} />
          <h1 className="text-2xl font-bold text-white">资源评估</h1>
        </div>
        <Link
          to="/assessment/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ backgroundColor: '#00E5CC', color: '#0A1628' }}
        >
          <Plus size={16} />
          新建评估
        </Link>
      </div>

      <div
        className="rounded-xl overflow-hidden border"
        style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#0A1628' }}>
              {['评估编号', '关联区块', '评估方法', '资源量', '置信度', '状态', '评估人', '评估日期', '操作'].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 font-medium"
                    style={{ color: '#8B9DC3' }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {assessments.map((a) => (
              <tr
                key={a.id}
                className="border-t"
                style={{ borderColor: '#1A3A5C' }}
              >
                <td className="px-4 py-3 text-white font-mono">{a.code}</td>
                <td className="px-4 py-3 text-white">{getBlockName(a.blockId)}</td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{ backgroundColor: '#1A3A5C', color: '#00E5CC' }}
                  >
                    {methodLabels[a.method]}
                  </span>
                </td>
                <td className="px-4 py-3 text-white">
                  {(a.result.totalResource / 10000).toLocaleString()} {a.result.unit}
                </td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: confidenceColors[a.result.confidence] + '20',
                      color: confidenceColors[a.result.confidence],
                    }}
                  >
                    {confidenceLabels[a.result.confidence]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      backgroundColor: statusConfig[a.status].color + '20',
                      color: statusConfig[a.status].color,
                    }}
                  >
                    {statusConfig[a.status].label}
                  </span>
                </td>
                <td className="px-4 py-3" style={{ color: '#8B9DC3' }}>{a.assessor}</td>
                <td className="px-4 py-3" style={{ color: '#8B9DC3' }}>{a.assessedAt}</td>
                <td className="px-4 py-3">
                  <Link
                    to={`/assessment/${a.id}`}
                    className="text-sm font-medium hover:underline"
                    style={{ color: '#00E5CC' }}
                  >
                    查看
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
