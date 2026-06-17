import { useState } from 'react';
import { useStore } from '@/store';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'lucide-react';
import type { Sample } from '@/types';

const SAMPLE_TYPES = [
  { value: 'polymetallic_nodule', label: '多金属结核' },
  { value: 'sulfide', label: '多金属硫化物' },
  { value: 'cobalt_crust', label: '富钴结壳' },
  { value: 'sediment', label: '沉积物' },
];

export default function SampleNew() {
  const navigate = useNavigate();
  const { blocks, voyages, addSample } = useStore();

  const [code, setCode] = useState('');
  const [type, setType] = useState<Sample['type']>('polymetallic_nodule');
  const [blockId, setBlockId] = useState('');
  const [voyageId, setVoyageId] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [depth, setDepth] = useState('');
  const [samplingDate, setSamplingDate] = useState('');
  const [samplingMethod, setSamplingMethod] = useState('');
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [description, setDescription] = useState('');

  const filteredVoyages = voyages.filter((v) => !blockId || v.blockId === blockId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSample: Sample = {
      id: `spl-${Date.now()}`,
      code,
      type,
      blockId,
      voyageId,
      location: { lat: parseFloat(lat), lng: parseFloat(lng), depth: parseFloat(depth) },
      samplingDate,
      samplingMethod,
      weight: parseFloat(weight),
      weightUnit,
      description,
    };
    addSample(newSample);
    navigate('/sampling');
  };

  const inputCls = 'w-full px-3 py-2 rounded-lg bg-[#0A1628] border border-[#1A3A5C] text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5CC] transition';
  const labelCls = 'block text-gray-400 text-sm mb-1';

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <Link to="/sampling" className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 w-fit">
        <ArrowLeft size={18} /> 返回取样列表
      </Link>

      <h1 className="text-2xl font-bold text-white mb-8">新建取样记录</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-6 space-y-5">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>样品编号</label>
              <input value={code} onChange={(e) => setCode(e.target.value)} required placeholder="如 GC-CC-A1-004" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>样品类型</label>
              <select value={type} onChange={(e) => setType(e.target.value as Sample['type'])} className={inputCls}>
                {SAMPLE_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>关联区块</label>
              <select value={blockId} onChange={(e) => { setBlockId(e.target.value); setVoyageId(''); }} className={inputCls}>
                <option value="">请选择区块</option>
                {blocks.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>关联航次</label>
              <select value={voyageId} onChange={(e) => setVoyageId(e.target.value)} className={inputCls}>
                <option value="">请选择航次</option>
                {filteredVoyages.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <p className={labelCls}>采样位置</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <input value={lat} onChange={(e) => setLat(e.target.value)} required type="number" step="any" placeholder="纬度" className={inputCls} />
              </div>
              <div>
                <input value={lng} onChange={(e) => setLng(e.target.value)} required type="number" step="any" placeholder="经度" className={inputCls} />
              </div>
              <div>
                <input value={depth} onChange={(e) => setDepth(e.target.value)} required type="number" step="any" placeholder="深度 (m)" className={inputCls} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>采样日期</label>
              <input value={samplingDate} onChange={(e) => setSamplingDate(e.target.value)} required type="date" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>采样方法</label>
              <input value={samplingMethod} onChange={(e) => setSamplingMethod(e.target.value)} required placeholder="如 箱式取样器" className={inputCls} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>样品重量</label>
              <div className="flex gap-2">
                <input value={weight} onChange={(e) => setWeight(e.target.value)} required type="number" step="any" placeholder="重量" className={inputCls} />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)} className={`${inputCls} w-24`}>
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className={labelCls}>样品描述</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="描述样品特征..."
              className={inputCls}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#00E5CC] text-[#0A1628] font-semibold hover:opacity-90 transition"
          >
            <Save size={18} /> 提交
          </button>
          <button
            type="button"
            onClick={() => navigate('/sampling')}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#1A3A5C] text-gray-300 hover:text-white hover:border-gray-500 transition"
          >
            <X size={18} /> 取消
          </button>
        </div>
      </form>
    </div>
  );
}
