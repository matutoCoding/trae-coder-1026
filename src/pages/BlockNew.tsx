import { useState } from 'react';
import { useStore } from '@/store';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, X } from 'lucide-react';

export default function BlockNew() {
  const navigate = useNavigate();
  const { addBlock } = useStore();

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [region, setRegion] = useState('');
  const [area, setArea] = useState('');
  const [areaUnit, setAreaUnit] = useState('km²');
  const [depthMin, setDepthMin] = useState('');
  const [depthMax, setDepthMax] = useState('');
  const [responsiblePerson, setResponsiblePerson] = useState('');
  const [coordinates, setCoordinates] = useState<{ lat: string; lng: string }[]>([
    { lat: '', lng: '' },
  ]);

  const addCoordinate = () => {
    setCoordinates([...coordinates, { lat: '', lng: '' }]);
  };

  const removeCoordinate = (index: number) => {
    if (coordinates.length <= 1) return;
    setCoordinates(coordinates.filter((_, i) => i !== index));
  };

  const updateCoordinate = (index: number, field: 'lat' | 'lng', value: string) => {
    const next = [...coordinates];
    next[index] = { ...next[index], [field]: value };
    setCoordinates(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString().slice(0, 10);
    addBlock({
      id: `blk-${Date.now()}`,
      name,
      code,
      status: 'planned',
      area: Number(area) || 0,
      areaUnit,
      coordinates: coordinates
        .filter((c) => c.lat && c.lng)
        .map((c) => ({ lat: Number(c.lat), lng: Number(c.lng) })),
      waterDepth: {
        min: Number(depthMin) || 0,
        max: Number(depthMax) || 0,
        unit: 'm',
      },
      region,
      responsiblePerson,
      createdAt: now,
      updatedAt: now,
      relatedVoyages: [],
      sampleCount: 0,
    });
    navigate('/blocks');
  };

  const inputCls =
    'w-full rounded-lg border border-[#1A3A5C] bg-[#0A1628] px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00E5CC] transition';
  const labelCls = 'mb-1 block text-sm font-medium text-gray-400';

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-2xl font-bold text-white">新建勘查区块</h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-6 rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">基本信息</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>区块名称</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="请输入区块名称" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>区块编号</label>
                <input value={code} onChange={(e) => setCode(e.target.value)} required placeholder="请输入区块编号" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>所在区域</label>
                <input value={region} onChange={(e) => setRegion(e.target.value)} required placeholder="请输入所在区域" className={inputCls} />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className={labelCls}>面积</label>
                  <input type="number" value={area} onChange={(e) => setArea(e.target.value)} required placeholder="0" min="0" className={inputCls} />
                </div>
                <div className="w-24">
                  <label className={labelCls}>单位</label>
                  <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)} className={inputCls}>
                    <option value="km²">km²</option>
                    <option value="m²">m²</option>
                    <option value="海里²">海里²</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls}>最小水深 (m)</label>
                <input type="number" value={depthMin} onChange={(e) => setDepthMin(e.target.value)} required placeholder="0" min="0" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>最大水深 (m)</label>
                <input type="number" value={depthMax} onChange={(e) => setDepthMax(e.target.value)} required placeholder="0" min="0" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>负责人</label>
                <input value={responsiblePerson} onChange={(e) => setResponsiblePerson(e.target.value)} required placeholder="请输入负责人" className={inputCls} />
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">边界坐标</h2>
              <button
                type="button"
                onClick={addCoordinate}
                className="flex items-center gap-1 rounded-lg bg-[#00E5CC]/10 px-3 py-1.5 text-sm text-[#00E5CC] transition hover:bg-[#00E5CC]/20"
              >
                <Plus size={14} />
                添加坐标
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#1A3A5C] text-left text-gray-500">
                    <th className="pb-2 pr-4 font-medium">序号</th>
                    <th className="pb-2 pr-4 font-medium">纬度</th>
                    <th className="pb-2 pr-4 font-medium">经度</th>
                    <th className="pb-2 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {coordinates.map((c, i) => (
                    <tr key={i} className="border-b border-[#1A3A5C]/50">
                      <td className="py-2 pr-4 text-gray-400">{i + 1}</td>
                      <td className="py-2 pr-4">
                        <input
                          type="number"
                          step="any"
                          value={c.lat}
                          onChange={(e) => updateCoordinate(i, 'lat', e.target.value)}
                          placeholder="纬度"
                          className="w-28 rounded border border-[#1A3A5C] bg-[#0A1628] px-2 py-1 text-sm text-white outline-none focus:border-[#00E5CC]"
                        />
                      </td>
                      <td className="py-2 pr-4">
                        <input
                          type="number"
                          step="any"
                          value={c.lng}
                          onChange={(e) => updateCoordinate(i, 'lng', e.target.value)}
                          placeholder="经度"
                          className="w-28 rounded border border-[#1A3A5C] bg-[#0A1628] px-2 py-1 text-sm text-white outline-none focus:border-[#00E5CC]"
                        />
                      </td>
                      <td className="py-2">
                        <button
                          type="button"
                          onClick={() => removeCoordinate(i)}
                          disabled={coordinates.length <= 1}
                          className="text-red-400 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-[#00E5CC] px-6 py-2.5 font-medium text-[#0A1628] transition hover:brightness-110"
            >
              <Save size={16} />
              提交
            </button>
            <button
              type="button"
              onClick={() => navigate('/blocks')}
              className="flex items-center gap-2 rounded-lg border border-[#1A3A5C] px-6 py-2.5 text-gray-400 transition hover:border-[#00E5CC] hover:text-white"
            >
              <X size={16} />
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
