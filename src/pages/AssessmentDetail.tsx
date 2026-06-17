import { useStore } from '@/store';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Activity, ShieldCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';

const methodLabels: Record<string, string> = {
  volumetric: '体积法',
  geostatistical: '地质统计法',
  analogue: '类比法',
};

const statusConfig: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: '#6B7280' },
  reviewing: { label: '审核中', color: '#F0B429' },
  approved: { label: '已批准', color: '#00E5CC' },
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

const paramLabels: Record<string, string> = {
  area: '面积',
  averageNoduleAbundance: '平均丰度',
  averageGrade: '平均品位',
  wetDensity: '湿密度',
  miningRecovery: '采矿回收率',
  volume: '体积',
  density: '密度',
  refArea: '参考区块面积',
  refResource: '参考区块资源量',
  targetArea: '目标区块面积',
  correctionFactor: '修正系数',
};

function formatNum(n: number) {
  return n.toLocaleString();
}

export default function AssessmentDetail() {
  const { id } = useParams();
  const { assessments, blocks } = useStore();

  const assessment = assessments.find((a) => a.id === id);
  if (!assessment) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0A1628' }}>
        <p style={{ color: '#8B9DC3' }}>未找到该评估记录</p>
      </div>
    );
  }

  const block = blocks.find((b) => b.id === assessment.blockId);
  const r = assessment.result;

  const chartData = [
    { name: '置信区间', value: r.confidenceInterval.lower, label: '下限' },
    { name: '资源量', value: r.totalResource, label: '总量' },
    { name: '置信区间', value: r.confidenceInterval.upper, label: '上限' },
  ];

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0A1628' }}>
      <Link
        to="/assessment"
        className="inline-flex items-center gap-2 mb-6 text-sm hover:underline"
        style={{ color: '#00E5CC' }}
      >
        <ArrowLeft size={16} />
        返回评估列表
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-white">{assessment.code}</h1>
        <span
          className="px-2 py-0.5 rounded text-xs font-medium"
          style={{ backgroundColor: '#1A3A5C', color: '#00E5CC' }}
        >
          {methodLabels[assessment.method]}
        </span>
        <span
          className="px-2 py-0.5 rounded text-xs font-medium"
          style={{
            backgroundColor: statusConfig[assessment.status].color + '20',
            color: statusConfig[assessment.status].color,
          }}
        >
          {statusConfig[assessment.status].label}
        </span>
      </div>

      <div className="flex items-center gap-6 mb-8 text-sm" style={{ color: '#8B9DC3' }}>
        <span>
          关联区块：
          {block ? (
            <Link to={`/blocks/${block.id}`} className="hover:underline" style={{ color: '#00E5CC' }}>
              {block.name}
            </Link>
          ) : (
            assessment.blockId
          )}
        </span>
        <span>评估人：{assessment.assessor}</span>
        <span>评估日期：{assessment.assessedAt}</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl p-6 border" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
          <div className="flex items-center gap-2 mb-2" style={{ color: '#8B9DC3' }}>
            <Activity size={16} />
            资源量
          </div>
          <div className="text-3xl font-bold" style={{ color: '#00E5CC' }}>
            {formatNum(r.totalResource)}
          </div>
          <div className="text-sm mt-1" style={{ color: '#8B9DC3' }}>{r.unit}</div>
        </div>

        <div className="rounded-xl p-6 border" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
          <div className="flex items-center gap-2 mb-2" style={{ color: '#8B9DC3' }}>
            <ShieldCheck size={16} />
            置信度
          </div>
          <span
            className="px-3 py-1 rounded-lg text-lg font-bold"
            style={{
              backgroundColor: confidenceColors[r.confidence] + '20',
              color: confidenceColors[r.confidence],
            }}
          >
            {confidenceLabels[r.confidence]}
          </span>
          <div className="text-sm mt-2" style={{ color: '#8B9DC3' }}>
            置信区间：{formatNum(r.confidenceInterval.lower)} ~ {formatNum(r.confidenceInterval.upper)} {r.unit}
          </div>
        </div>

        <div className="rounded-xl p-6 border" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
          <div className="text-sm mb-2" style={{ color: '#8B9DC3' }}>品位</div>
          <div className="text-3xl font-bold text-white">{r.grade}</div>
          <div className="text-sm mt-1" style={{ color: '#8B9DC3' }}>{r.gradeUnit}</div>
        </div>
      </div>

      <div className="rounded-xl p-6 border mb-8" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
        <h2 className="text-lg font-semibold text-white mb-4">评估参数</h2>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#0A1628' }}>
              <th className="text-left px-4 py-2 font-medium" style={{ color: '#8B9DC3' }}>参数</th>
              <th className="text-left px-4 py-2 font-medium" style={{ color: '#8B9DC3' }}>值</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(assessment.parameters).map(([key, value]) => (
              <tr key={key} className="border-t" style={{ borderColor: '#1A3A5C' }}>
                <td className="px-4 py-2 text-white">{paramLabels[key] ?? key}</td>
                <td className="px-4 py-2 text-white">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl p-6 border" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
        <h2 className="text-lg font-semibold text-white mb-4">置信区间图</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A3A5C" />
            <XAxis type="number" tick={{ fill: '#8B9DC3', fontSize: 12 }} />
            <YAxis type="category" dataKey="label" tick={{ fill: '#8B9DC3', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0D1F3C', border: '1px solid #1A3A5C', color: '#fff' }}
              formatter={(v: number) => [formatNum(v), '值']}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={i === 0 ? '#EF4444' : i === 1 ? '#00E5CC' : '#22C55E'}
                  fillOpacity={i === 0 ? 0.5 : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
