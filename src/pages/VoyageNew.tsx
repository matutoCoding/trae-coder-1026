import { useState, type FormEvent } from 'react';
import { useStore } from '@/store';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';
import type { Voyage } from '@/types';

export default function VoyageNew() {
  const navigate = useNavigate();
  const { blocks, addVoyage } = useStore();

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [blockId, setBlockId] = useState('');
  const [vessel, setVessel] = useState('');
  const [captain, setCaptain] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newVoyage: Voyage = {
      id: `voy-${Date.now()}`,
      code,
      name,
      blockId,
      status: 'planned',
      startDate,
      endDate,
      vessel,
      captain,
      crew: [],
      tasks: [],
      logs: [],
      equipment: [],
    };
    addVoyage(newVoyage);
    navigate('/voyages');
  };

  const inputCls =
    'w-full rounded-lg border border-[#1A3A5C] bg-[#0A1628] px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-[#00E5CC] transition-colors';
  const labelCls = 'mb-1.5 block text-xs font-medium text-gray-400';

  return (
    <div className="min-h-screen bg-[#0A1628] p-6">
      <h1 className="mb-6 text-2xl font-bold text-white">新建航次</h1>

      <div className="mx-auto max-w-2xl rounded-xl border border-[#1A3A5C] bg-[#0D1F3C] p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>航次编号</label>
              <input value={code} onChange={(e) => setCode(e.target.value)} required placeholder="如 HY-2026-04" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>航次名称</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="如 CC区A1区块调查航次" className={inputCls} />
            </div>
          </div>

          <div>
            <label className={labelCls}>关联区块</label>
            <select value={blockId} onChange={(e) => setBlockId(e.target.value)} required className={inputCls}>
              <option value="">请选择区块</option>
              {blocks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.code} - {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>调查船</label>
              <input value={vessel} onChange={(e) => setVessel(e.target.value)} required placeholder="如 海洋六号" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>船长</label>
              <input value={captain} onChange={(e) => setCaptain(e.target.value)} required placeholder="如 周航" className={inputCls} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>计划开始日期</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>计划结束日期</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className={inputCls} />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/voyages')}
              className="flex items-center gap-2 rounded-lg border border-[#1A3A5C] bg-[#0D1F3C] px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
              取消
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-[#00E5CC] px-4 py-2 text-sm font-medium text-[#0A1628] hover:bg-[#00E5CC]/90 transition-colors"
            >
              <Save size={16} />
              提交
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
