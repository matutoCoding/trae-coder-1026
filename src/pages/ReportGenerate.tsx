import { useState } from 'react';
import { useStore } from '@/store';
import { useNavigate } from 'react-router-dom';
import { FileText, Ship, Leaf, BarChart3, MapPin, Anchor, ClipboardCheck } from 'lucide-react';

type ReportType = 'exploration' | 'voyage' | 'environmental' | 'resource';

const reportTypes: { type: ReportType; label: string; icon: React.ReactNode; desc: string }[] = [
  { type: 'exploration', label: '勘查报告', icon: <MapPin size={28} />, desc: '区块勘查数据综合分析与成果总结' },
  { type: 'voyage', label: '航次报告', icon: <Ship size={28} />, desc: '航次调查任务执行与数据采集报告' },
  { type: 'environmental', label: '环境评估报告', icon: <Leaf size={28} />, desc: '深海环境影响评估与基线调查报告' },
  { type: 'resource', label: '资源评估报告', icon: <BarChart3 size={28} />, desc: '资源量估算与经济评价分析报告' },
];

export default function ReportGenerate() {
  const { blocks, voyages, assessments, addReport } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [reportType, setReportType] = useState<ReportType | ''>('');
  const [relatedId, setRelatedId] = useState('');

  const handleTypeSelect = (type: ReportType) => {
    setReportType(type);
    setRelatedId('');
    setStep(2);
  };

  const handleRelatedSelect = (id: string) => {
    setRelatedId(id);
    setStep(3);
  };

  const getRelatedLabel = () => {
    switch (reportType) {
      case 'exploration':
      case 'environmental':
        return '选择区块';
      case 'voyage':
        return '选择航次';
      case 'resource':
        return '选择评估';
    }
  };

  const getRelatedOptions = () => {
    switch (reportType) {
      case 'exploration':
      case 'environmental':
        return blocks.map((b) => ({ id: b.id, label: b.name }));
      case 'voyage':
        return voyages.map((v) => ({ id: v.id, label: `${v.code} - ${v.name}` }));
      case 'resource':
        return assessments.map((a) => ({ id: a.id, label: `${a.code}` }));
      default:
        return [];
    }
  };

  const getRelatedName = () => {
    const opts = getRelatedOptions();
    return opts.find((o) => o.id === relatedId)?.label ?? '';
  };

  const handleGenerate = () => {
    if (!reportType || !relatedId) return;

    const typeLabel = reportTypes.find((t) => t.type === reportType)?.label ?? '';
    const report = {
      id: `rpt-${Date.now()}`,
      title: `${getRelatedName()}${typeLabel}`,
      type: reportType,
      status: 'generating' as const,
      relatedBlockId: reportType === 'exploration' || reportType === 'environmental' ? relatedId : undefined,
      relatedVoyageId: reportType === 'voyage' ? relatedId : undefined,
      relatedAssessmentId: reportType === 'resource' ? relatedId : undefined,
      createdAt: new Date().toISOString().slice(0, 10),
      author: '当前用户',
      summary: '',
    };

    addReport(report);
    navigate('/reports');
  };

  const stepLabels = ['选择类型', '关联数据', '确认生成'];

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0A1628' }}>
      <div className="flex items-center gap-3 mb-8">
        <FileText size={24} style={{ color: '#00E5CC' }} />
        <h1 className="text-2xl font-bold text-white">生成报告</h1>
      </div>

      <div className="flex items-center justify-center gap-2 mb-8">
        {stepLabels.map((label, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                backgroundColor: step > i ? '#00E5CC' : step === i + 1 ? '#00E5CC' : '#1A3A5C',
                color: step >= i + 1 ? '#0A1628' : '#8B9DC3',
              }}
            >
              {i + 1}
            </div>
            <span
              className="text-sm"
              style={{ color: step >= i + 1 ? '#00E5CC' : '#8B9DC3' }}
            >
              {label}
            </span>
            {i < 2 && (
              <div className="w-12 h-0.5" style={{ backgroundColor: step > i + 1 ? '#00E5CC' : '#1A3A5C' }} />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {reportTypes.map(({ type, label, icon, desc }) => (
            <button
              key={type}
              onClick={() => handleTypeSelect(type)}
              className="rounded-xl p-6 border text-left transition-all hover:border-[#00E5CC]"
              style={{ backgroundColor: '#0D1F3C', borderColor: reportType === type ? '#00E5CC' : '#1A3A5C' }}
            >
              <div className="mb-3" style={{ color: '#00E5CC' }}>{icon}</div>
              <div className="text-white font-medium mb-1">{label}</div>
              <div className="text-sm" style={{ color: '#8B9DC3' }}>{desc}</div>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="max-w-md mx-auto">
          <h2 className="text-lg font-semibold text-white mb-4">{getRelatedLabel()}</h2>
          <div className="space-y-2">
            {getRelatedOptions().map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleRelatedSelect(opt.id)}
                className="w-full rounded-lg p-3 border text-left text-sm transition-all hover:border-[#00E5CC]"
                style={{
                  backgroundColor: relatedId === opt.id ? '#00E5CC20' : '#0D1F3C',
                  borderColor: relatedId === opt.id ? '#00E5CC' : '#1A3A5C',
                  color: '#fff',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && reportType && (
        <div className="max-w-md mx-auto">
          <div className="rounded-xl p-6 border mb-6" style={{ backgroundColor: '#0D1F3C', borderColor: '#1A3A5C' }}>
            <h2 className="text-lg font-semibold text-white mb-4">确认信息</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span style={{ color: '#8B9DC3' }}>报告类型</span>
                <span className="text-white">{reportTypes.find((t) => t.type === reportType)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: '#8B9DC3' }}>关联数据</span>
                <span className="text-white">{getRelatedName()}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium"
              style={{ backgroundColor: '#00E5CC', color: '#0A1628' }}
            >
              <ClipboardCheck size={16} />
              生成报告
            </button>
            <button
              onClick={() => setStep(2)}
              className="px-6 py-2 rounded-lg text-sm font-medium border"
              style={{ borderColor: '#1A3A5C', color: '#8B9DC3', backgroundColor: 'transparent' }}
            >
              上一步
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
