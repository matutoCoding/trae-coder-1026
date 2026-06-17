import { useStore } from '@/store';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Ruler,
  Droplets,
  MapPin,
  User,
  Calendar,
  Gem,
  Ship,
  FlaskConical,
  ClipboardCheck,
} from 'lucide-react';
import type { Block } from '@/types';

const STATUS_MAP: Record<Block['status'], { label: string; color: string }> = {
  planned: { label: '计划中', color: '#6B7280' },
  surveying: { label: '调查中', color: '#00E5CC' },
  sampled: { label: '已取样', color: '#1A6FB5' },
  evaluated: { label: '已评估', color: '#F0B429' },
  completed: { label: '已完成', color: '#22C55E' },
};

const SAMPLE_TYPE_LABEL: Record<string, string> = {
  polymetallic_nodule: '多金属结核',
  sulfide: '硫化物',
  cobalt_crust: '富钴结壳',
  sediment: '沉积物',
};

export default function BlockDetail() {
  const { id } = useParams();
  const { blocks, voyages, samples, assessments } = useStore();

  const block = blocks.find((b) => b.id === id);
  if (!block) {
    return (
      <div className="min-h-screen bg-[#0A1628] flex items-center justify-center text-gray-500">
        区块不存在
      </div>
    );
  }

  const st = STATUS_MAP[block.status];
  const relatedVoyages = voyages.filter((v) => block.relatedVoyages.includes(v.id));
  const blockSamples = samples.filter((s) => s.blockId === block.id);
  const blockAssessment = assessments.find((a) => a.blockId === block.id);

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="mx-auto max-w-5xl">
        <Link to="/blocks" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-[#00E5CC] transition">
          <ArrowLeft size={16} />
          返回区块列表
        </Link>

        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{block.name}</h1>
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                style={{ backgroundColor: `${st.color}20`, color: st.color }}
              >
                {st.label}
              </span>
            </div>
            <span className="text-sm text-gray-500">{block.code}</span>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <InfoItem icon={<Ruler size={16} />} label="面积" value={`${block.area.toLocaleString()} ${block.areaUnit}`} />
          <InfoItem icon={<Droplets size={16} />} label="水深范围" value={`${block.waterDepth.min}-${block.waterDepth.max} ${block.waterDepth.unit}`} />
          <InfoItem icon={<MapPin size={16} />} label="所在区域" value={block.region} />
          <InfoItem icon={<User size={16} />} label="负责人" value={block.responsiblePerson} />
          <InfoItem icon={<Calendar size={16} />} label="创建日期" value={block.createdAt} />
          <InfoItem icon={<Calendar size={16} />} label="更新日期" value={block.updatedAt} />
          <InfoItem icon={<FlaskConical size={16} />} label="样品数量" value={`${block.sampleCount}`} />
          <InfoItem icon={<Gem size={16} />} label="资源估算" value={block.resourceEstimate || '暂无'} />
        </div>

        <Section title="边界坐标">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1A3A5C] text-left text-gray-500">
                  <th className="pb-2 pr-4 font-medium">序号</th>
                  <th className="pb-2 pr-4 font-medium">纬度</th>
                  <th className="pb-2 font-medium">经度</th>
                </tr>
              </thead>
              <tbody>
                {block.coordinates.map((c, i) => (
                  <tr key={i} className="border-b border-[#1A3A5C]/50">
                    <td className="py-2 pr-4 text-gray-400">{i + 1}</td>
                    <td className="py-2 pr-4 text-white">{c.lat}</td>
                    <td className="py-2 text-white">{c.lng}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="关联航次">
          {relatedVoyages.length === 0 ? (
            <p className="text-sm text-gray-500">暂无关联航次</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedVoyages.map((voy) => (
                <Link
                  key={voy.id}
                  to={`/voyages/${voy.id}`}
                  className="flex items-center gap-3 rounded-lg border border-[#1A3A5C] bg-[#0A1628] p-3 transition hover:border-[#00E5CC]/50"
                >
                  <Ship size={18} className="text-[#00E5CC]" />
                  <div>
                    <div className="text-sm font-medium text-white">{voy.name}</div>
                    <div className="text-xs text-gray-500">{voy.code} · {voy.startDate} ~ {voy.endDate}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Section>

        <Section title="区块样品">
          {blockSamples.length === 0 ? (
            <p className="text-sm text-gray-500">暂无样品数据</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#1A3A5C] text-left text-gray-500">
                    <th className="pb-2 pr-4 font-medium">编号</th>
                    <th className="pb-2 pr-4 font-medium">类型</th>
                    <th className="pb-2 pr-4 font-medium">采样方式</th>
                    <th className="pb-2 pr-4 font-medium">重量</th>
                    <th className="pb-2 font-medium">采样日期</th>
                  </tr>
                </thead>
                <tbody>
                  {blockSamples.map((s) => (
                    <tr key={s.id} className="border-b border-[#1A3A5C]/50">
                      <td className="py-2 pr-4 text-white">{s.code}</td>
                      <td className="py-2 pr-4 text-gray-300">{SAMPLE_TYPE_LABEL[s.type] || s.type}</td>
                      <td className="py-2 pr-4 text-gray-300">{s.samplingMethod}</td>
                      <td className="py-2 pr-4 text-gray-300">{s.weight} {s.weightUnit}</td>
                      <td className="py-2 text-gray-300">{s.samplingDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        <Section title="资源评估">
          {blockAssessment ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#1A3A5C] bg-[#0A1628] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <ClipboardCheck size={16} className="text-[#F0B429]" />
                  <span className="text-sm font-medium text-white">{blockAssessment.code}</span>
                </div>
                <div className="space-y-1 text-sm text-gray-400">
                  <p>评估方法: {blockAssessment.method === 'volumetric' ? '体积法' : blockAssessment.method === 'geostatistical' ? '地质统计法' : '类比法'}</p>
                  <p>资源总量: {blockAssessment.result.totalResource.toLocaleString()} {blockAssessment.result.unit}</p>
                  <p>品位: {blockAssessment.result.grade} {blockAssessment.result.gradeUnit}</p>
                  <p>置信度: {blockAssessment.result.confidence === 'high' ? '高' : blockAssessment.result.confidence === 'medium' ? '中' : '低'}</p>
                  <p>评估人: {blockAssessment.assessor} · {blockAssessment.assessedAt}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">暂无资源评估数据</p>
          )}
        </Section>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] p-3">
      <div className="mb-1 flex items-center gap-1.5 text-xs text-gray-500">
        {icon}
        {label}
      </div>
      <div className="text-sm text-white truncate">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
      <h2 className="mb-4 text-lg font-semibold text-white">{title}</h2>
      {children}
    </div>
  );
}
