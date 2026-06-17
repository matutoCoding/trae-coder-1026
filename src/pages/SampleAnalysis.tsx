import { useStore } from '@/store';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const TYPE_MAP: Record<string, { label: string; color: string }> = {
  polymetallic_nodule: { label: '多金属结核', color: '#00E5CC' },
  sulfide: { label: '多金属硫化物', color: '#F0B429' },
  cobalt_crust: { label: '富钴结壳', color: '#A855F7' },
  sediment: { label: '沉积物', color: '#6B7280' },
};

const PIE_COLORS = ['#00E5CC', '#F0B429', '#A855F7', '#3B82F6', '#6B7280'];
const BAR_COLORS = ['#00E5CC', '#F0B429', '#A855F7', '#3B82F6', '#EF4444', '#10B981'];

export default function SampleAnalysis() {
  const { id } = useParams();
  const { samples } = useStore();
  const sample = samples.find((s) => s.id === id);

  if (!sample) {
    return (
      <div className="min-h-screen bg-[#0A1628] flex items-center justify-center">
        <p className="text-gray-400">未找到样品数据</p>
      </div>
    );
  }

  const t = TYPE_MAP[sample.type];
  const analysis = sample.analysis;

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="flex items-center gap-4 mb-6">
        <Link to={`/sampling/${sample.id}`} className="flex items-center gap-2 text-gray-400 hover:text-white">
          <ArrowLeft size={18} /> 返回详情
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-white mb-8">
        样品分析 - <span style={{ color: t.color }}>{sample.code}</span>
      </h1>

      {!analysis ? (
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-16 text-center">
          <p className="text-gray-500 text-lg">暂无分析数据</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
              <h3 className="text-white font-semibold mb-3">样品摘要</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">编号</span>
                  <span className="text-white font-mono">{sample.code}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">类型</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: t.color + '22', color: t.color }}>{t.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">重量</span>
                  <span className="text-white">{sample.weight}{sample.weightUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">深度</span>
                  <span className="text-white">{sample.location.depth}m</span>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
              <h3 className="text-white font-semibold mb-3">分析信息</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <User size={14} className="text-[#00E5CC]" />
                  <span className="text-gray-400">分析人：</span>
                  <span className="text-white">{analysis.analyst}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-[#00E5CC]" />
                  <span className="text-gray-400">分析日期：</span>
                  <span className="text-white">{analysis.analyzedAt}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
                <h3 className="text-white font-semibold mb-4">矿物组成</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={analysis.mineralComposition}
                      dataKey="percentage"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, percentage }) => `${name} ${percentage}%`}
                    >
                      {analysis.mineralComposition.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0D1F3C', border: '1px solid #1A3A5C', borderRadius: 8 }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ color: '#9CA3AF', fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
                <h3 className="text-white font-semibold mb-4">元素含量</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={analysis.elementContent}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A3A5C" />
                    <XAxis dataKey="element" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0D1F3C', border: '1px solid #1A3A5C', borderRadius: 8 }}
                      itemStyle={{ color: '#fff' }}
                      formatter={(value: number, _: string, props: { payload: { unit: string } }) => [`${value} ${props.payload.unit}`, '含量']}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {analysis.elementContent.map((_, i) => (
                        <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
              <h3 className="text-white font-semibold mb-4">物理性质</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#1A3A5C] text-gray-400">
                    <th className="text-left py-2">性质</th>
                    <th className="text-left py-2">数值</th>
                    <th className="text-left py-2">单位</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.physicalProperties.map((p, i) => (
                    <tr key={i} className="border-b border-[#1A3A5C]/50">
                      <td className="py-2 text-white">{p.property}</td>
                      <td className="py-2 text-[#00E5CC] font-mono">{p.value}</td>
                      <td className="py-2 text-gray-400">{p.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
