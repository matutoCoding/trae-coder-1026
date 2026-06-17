import { useStore } from '@/store';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FlaskConical, MapPin, Anchor, Calendar, Scale, FileText, Droplets } from 'lucide-react';

const TYPE_MAP: Record<string, { label: string; color: string }> = {
  polymetallic_nodule: { label: '多金属结核', color: '#00E5CC' },
  sulfide: { label: '多金属硫化物', color: '#F0B429' },
  cobalt_crust: { label: '富钴结壳', color: '#A855F7' },
  sediment: { label: '沉积物', color: '#6B7280' },
};

export default function SampleDetail() {
  const { id } = useParams();
  const { samples, blocks, voyages } = useStore();
  const sample = samples.find((s) => s.id === id);

  if (!sample) {
    return (
      <div className="min-h-screen bg-[#0A1628] flex items-center justify-center">
        <p className="text-gray-400">未找到样品数据</p>
      </div>
    );
  }

  const t = TYPE_MAP[sample.type];
  const block = blocks.find((b) => b.id === sample.blockId);
  const voyage = voyages.find((v) => v.id === sample.voyageId);

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <Link to="/sampling" className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 w-fit">
        <ArrowLeft size={18} /> 返回取样列表
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-white">{sample.code}</h1>
        <span
          className="px-3 py-1 rounded-full text-sm font-medium"
          style={{ backgroundColor: t.color + '22', color: t.color, border: `1px solid ${t.color}44` }}
        >
          {t.label}
        </span>
        <div className="flex items-center gap-2 text-gray-300 ml-auto">
          <Scale size={16} />
          <span>{sample.weight}{sample.weightUnit}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
          <h2 className="text-lg font-semibold text-white mb-4">基本信息</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-2">
              <Anchor size={16} className="text-[#00E5CC] mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">关联区块</p>
                {block ? (
                  <Link to={`/blocks/${block.id}`} className="text-white hover:text-[#00E5CC] transition">{block.name}</Link>
                ) : (
                  <p className="text-white">-</p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-2">
              <FileText size={16} className="text-[#00E5CC] mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">关联航次</p>
                {voyage ? (
                  <Link to={`/voyages/${voyage.id}`} className="text-white hover:text-[#00E5CC] transition">{voyage.name}</Link>
                ) : (
                  <p className="text-white">-</p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar size={16} className="text-[#00E5CC] mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">采样日期</p>
                <p className="text-white">{sample.samplingDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Droplets size={16} className="text-[#00E5CC] mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs">采样方法</p>
                <p className="text-white">{sample.samplingMethod}</p>
              </div>
            </div>
          </div>
          {sample.description && (
            <div className="mt-4 pt-4 border-t border-[#1A3A5C]">
              <p className="text-gray-400 text-xs mb-1">样品描述</p>
              <p className="text-gray-300 text-sm leading-relaxed">{sample.description}</p>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-5">
          <h2 className="text-lg font-semibold text-white mb-4">
            <MapPin size={18} className="inline mr-2 text-[#00E5CC]" />
            采样位置
          </h2>
          <div className="space-y-4">
            <div className="flex gap-6">
              <div>
                <p className="text-gray-400 text-xs">纬度</p>
                <p className="text-white font-mono text-lg">{sample.location.lat.toFixed(4)}°</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">经度</p>
                <p className="text-white font-mono text-lg">{sample.location.lng.toFixed(4)}°</p>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-2">深度</p>
              <div className="relative h-12 rounded-lg bg-[#0A1628] border border-[#1A3A5C] overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00E5CC]/30 to-transparent transition-all"
                  style={{ height: `${Math.min((sample.location.depth / 6000) * 100, 100)}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-mono font-bold">{sample.location.depth}m</span>
                </div>
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>0m</span>
                <span>6000m</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {sample.analysis && (
        <Link
          to={`/sampling/${sample.id}/analysis`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F0B429] text-[#0A1628] font-semibold hover:opacity-90 transition"
        >
          <FlaskConical size={18} />
          查看分析结果
        </Link>
      )}
    </div>
  );
}
