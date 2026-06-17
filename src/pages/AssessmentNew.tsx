import { useState } from 'react';
import { useStore } from '@/store';
import { useNavigate } from 'react-router-dom';
import { FilePlus } from 'lucide-react';

type Method = 'volumetric' | 'geostatistical' | 'analogue';

const methodParams: Record<Method, { key: string; label: string }[]> = {
  volumetric: [
    { key: 'volume', label: '体积' },
    { key: 'density', label: '密度' },
    { key: 'averageGrade', label: '平均品位' },
    { key: 'miningRecovery', label: '采矿回收率' },
  ],
  geostatistical: [
    { key: 'area', label: '面积' },
    { key: 'averageNoduleAbundance', label: '平均丰度' },
    { key: 'averageGrade', label: '平均品位' },
    { key: 'wetDensity', label: '湿密度' },
    { key: 'miningRecovery', label: '采矿回收率' },
  ],
  analogue: [
    { key: 'refArea', label: '参考区块面积' },
    { key: 'refResource', label: '参考区块资源量' },
    { key: 'targetArea', label: '目标区块面积' },
    { key: 'correctionFactor', label: '修正系数' },
  ],
};

const methodLabels: Record<Method, string> = {
  volumetric: '体积法',
  geostatistical: '地质统计法',
  analogue: '类比法',
};

export default function AssessmentNew() {
  const { blocks, addAssessment } = useStore();
  const navigate = useNavigate();

  const [code, setCode] = useState('');
  const [blockId, setBlockId] = useState('');
  const [method, setMethod] = useState<Method>('volumetric');
  const [params, setParams] = useState<Record<string, number>>({});

  const currentParams = methodParams[method];

  const handleParamChange = (key: string, value: string) => {
    setParams((prev) => ({ ...prev, [key]: parseFloat(value) || 0 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalResource = method === 'volumetric'
      ? (params.volume ?? 0) * (params.density ?? 0) * (params.averageGrade ?? 0) * (params.miningRecovery ?? 0)
      : method === 'geostatistical'
        ? (params.area ?? 0) * (params.averageNoduleAbundance ?? 0) * (params.averageGrade ?? 0) * (params.wetDensity ?? 0) * (params.miningRecovery ?? 0)
        : (params.refResource ?? 0) * ((params.targetArea ?? 0) / (params.refArea ?? 1)) * (params.correctionFactor ?? 1);

    const newAssessment = {
      id: `ass-${Date.now()}`,
      code,
      blockId,
      method,
      status: 'draft' as const,
      parameters: params,
      result: {
        totalResource: Math.round(totalResource),
        unit: '吨',
        confidence: 'low' as const,
        confidenceInterval: {
          lower: Math.round(totalResource * 0.65),
          upper: Math.round(totalResource * 1.35),
        },
        grade: params.averageGrade ?? 0,
        gradeUnit: '%Ni',
      },
      assessedAt: new Date().toISOString().slice(0, 10),
      assessor: '当前用户',
    };

    addAssessment(newAssessment);
    navigate('/assessment');
  };

  const inputStyle = {
    backgroundColor: '#0A1628',
    border: '1px solid #1A3A5C',
    color: '#fff',
    borderRadius: 8,
    padding: '8px 12px',
    width: '100%',
    outline: 'none' as const,
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0A1628' }}>
      <div className="flex items-center gap-3 mb-6">
        <FilePlus size={24} style={{ color: '#00E5CC' }} />
        <h1 className="text-2xl font-bold text-white">新建资源评估</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl p-6 border max-w-2xl"
        style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}
      >
        <div className="mb-4">
          <label className="block text-sm mb-1" style={{ color: '#8B9DC3' }}>评估编号</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="例如 RES-CC-A1-002"
            style={inputStyle}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-1" style={{ color: '#8B9DC3' }}>关联区块</label>
          <select
            value={blockId}
            onChange={(e) => setBlockId(e.target.value)}
            style={inputStyle}
            required
          >
            <option value="">请选择区块</option>
            {blocks.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm mb-1" style={{ color: '#8B9DC3' }}>评估方法</label>
          <select
            value={method}
            onChange={(e) => {
              setMethod(e.target.value as Method);
              setParams({});
            }}
            style={inputStyle}
          >
            <option value="volumetric">体积法</option>
            <option value="geostatistical">地质统计法</option>
            <option value="analogue">类比法</option>
          </select>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-medium mb-3" style={{ color: '#00E5CC' }}>
            {methodLabels[method]}参数
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {currentParams.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm mb-1" style={{ color: '#8B9DC3' }}>{label}</label>
                <input
                  type="number"
                  step="any"
                  value={params[key] ?? ''}
                  onChange={(e) => handleParamChange(key, e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-2 rounded-lg text-sm font-medium"
            style={{ backgroundColor: '#00E5CC', color: '#0A1628' }}
          >
            提交
          </button>
          <button
            type="button"
            onClick={() => navigate('/assessment')}
            className="px-6 py-2 rounded-lg text-sm font-medium border"
            style={{ borderColor: '#1A3A5C', color: '#8B9DC3', backgroundColor: 'transparent' }}
          >
            取消
          </button>
        </div>
      </form>
    </div>
  );
}
