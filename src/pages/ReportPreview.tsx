import { useParams, Link } from 'react-router-dom';
import { useStore } from '@/store';
import { ArrowLeft, Download, Printer, Share2 } from 'lucide-react';

export default function ReportPreview() {
  const { id } = useParams();
  const { reports, blocks, voyages, assessments } = useStore();
  const report = reports.find((r) => r.id === id);

  if (!report) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-400 text-lg">报告未找到</p>
      </div>
    );
  }

  const block = report.relatedBlockId
    ? blocks.find((b) => b.id === report.relatedBlockId)
    : null;
  const voyage = report.relatedVoyageId
    ? voyages.find((v) => v.id === report.relatedVoyageId)
    : null;
  const assessment = report.relatedAssessmentId
    ? assessments.find((a) => a.id === report.relatedAssessmentId)
    : null;

  const typeLabels: Record<string, string> = {
    exploration: '勘查报告',
    voyage: '航次报告',
    environmental: '环境评估报告',
    resource: '资源评估报告',
  };

  const statusColors: Record<string, string> = {
    draft: 'text-gray-400',
    generating: 'text-gold-accent',
    completed: 'text-cyan-glow',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Link
          to="/reports"
          className="flex items-center gap-2 text-gray-400 hover:text-cyan-glow transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">返回报告列表</span>
        </Link>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ocean-800 border border-[#1A3A5C] text-gray-300 hover:bg-ocean-700 transition-colors text-sm">
            <Share2 className="w-4 h-4" />
            分享
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ocean-800 border border-[#1A3A5C] text-gray-300 hover:bg-ocean-700 transition-colors text-sm">
            <Printer className="w-4 h-4" />
            打印
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-glow text-ocean-900 font-semibold hover:opacity-90 transition-opacity text-sm">
            <Download className="w-4 h-4" />
            导出PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="card-ocean p-8">
            <div className="text-center border-b border-[#1A3A5C] pb-6 mb-8">
              <h1 className="font-heading text-2xl font-bold text-white mb-2">
                {report.title}
              </h1>
              <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                <span>{typeLabels[report.type]}</span>
                <span>|</span>
                <span>{report.author}</span>
                <span>|</span>
                <span>{report.createdAt}</span>
              </div>
              <div className={`mt-3 text-sm ${statusColors[report.status]}`}>
                {report.status === 'completed'
                  ? '✓ 报告已完成'
                  : report.status === 'generating'
                  ? '⏳ 报告生成中...'
                  : '○ 报告草稿'}
              </div>
            </div>

            <div className="space-y-6 text-gray-300 leading-relaxed">
              <section>
                <h2 className="font-heading text-lg font-semibold text-cyan-glow mb-3">
                  一、概述
                </h2>
                <p>{report.summary}</p>
              </section>

              <section>
                <h2 className="font-heading text-lg font-semibold text-cyan-glow mb-3">
                  二、关联数据
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {block && (
                    <div className="bg-ocean-900 p-4 rounded-lg border border-[#1A3A5C]">
                      <p className="text-xs text-gray-500 mb-1">关联区块</p>
                      <Link
                        to={`/blocks/${block.id}`}
                        className="text-cyan-glow hover:underline text-sm"
                      >
                        {block.name}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">
                        {block.area} {block.areaUnit} · {block.region}
                      </p>
                    </div>
                  )}
                  {voyage && (
                    <div className="bg-ocean-900 p-4 rounded-lg border border-[#1A3A5C]">
                      <p className="text-xs text-gray-500 mb-1">关联航次</p>
                      <Link
                        to={`/voyages/${voyage.id}`}
                        className="text-cyan-glow hover:underline text-sm"
                      >
                        {voyage.name}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">
                        {voyage.vessel} · {voyage.startDate} ~ {voyage.endDate}
                      </p>
                    </div>
                  )}
                  {assessment && (
                    <div className="bg-ocean-900 p-4 rounded-lg border border-[#1A3A5C]">
                      <p className="text-xs text-gray-500 mb-1">关联评估</p>
                      <Link
                        to={`/assessment/${assessment.id}`}
                        className="text-cyan-glow hover:underline text-sm"
                      >
                        {assessment.code}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">
                        资源量 {assessment.result.totalResource.toLocaleString()}{' '}
                        {assessment.result.unit}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-lg font-semibold text-cyan-glow mb-3">
                  三、主要发现
                </h2>
                <div className="bg-ocean-900 p-4 rounded-lg border border-[#1A3A5C] space-y-2">
                  {block && (
                    <p className="text-sm">
                      • 勘查区块面积 {block.area.toLocaleString()} {block.areaUnit}，
                      水深范围 {block.waterDepth.min}-{block.waterDepth.max}{' '}
                      {block.waterDepth.unit}
                    </p>
                  )}
                  {block && block.sampleCount > 0 && (
                    <p className="text-sm">
                      • 累计采集样品 {block.sampleCount} 份，覆盖主要矿化区域
                    </p>
                  )}
                  {assessment && (
                    <p className="text-sm">
                      • 资源量评估：{assessment.result.totalResource.toLocaleString()}{' '}
                      {assessment.result.unit}，品位{' '}
                      {assessment.result.grade} {assessment.result.gradeUnit}，置信度
                      {assessment.result.confidence === 'high'
                        ? '高'
                        : assessment.result.confidence === 'medium'
                        ? '中'
                        : '低'}
                    </p>
                  )}
                  <p className="text-sm">
                    • 环境基线调查数据表明该区域生态环境状况良好，各项参数均在正常范围内
                  </p>
                </div>
              </section>

              <section>
                <h2 className="font-heading text-lg font-semibold text-cyan-glow mb-3">
                  四、结论与建议
                </h2>
                <div className="bg-ocean-900 p-4 rounded-lg border border-[#1A3A5C] space-y-2 text-sm">
                  <p>
                    1. 该区块具有良好的多金属矿产资源开发前景，建议进一步开展详细勘查工作
                  </p>
                  <p>
                    2. 建议增加加密取样站位，提高资源量评估的置信度
                  </p>
                  <p>
                    3. 环境影响评估需持续监测，建立长期环境基线数据
                  </p>
                  <p>
                    4. 建议开展采矿试验，评估技术可行性和经济性
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card-ocean p-4">
            <h3 className="font-heading text-sm font-semibold text-gray-400 mb-3">
              报告信息
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">类型</span>
                <span className="text-gray-300">{typeLabels[report.type]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">作者</span>
                <span className="text-gray-300">{report.author}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">创建日期</span>
                <span className="text-gray-300">{report.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">状态</span>
                <span className={statusColors[report.status]}>
                  {report.status === 'completed'
                    ? '已完成'
                    : report.status === 'generating'
                    ? '生成中'
                    : '草稿'}
                </span>
              </div>
            </div>
          </div>

          <div className="card-ocean p-4">
            <h3 className="font-heading text-sm font-semibold text-gray-400 mb-3">
              文档统计
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">章节数</span>
                <span className="text-gray-300">4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">关联数据</span>
                <span className="text-gray-300">
                  {[block, voyage, assessment].filter(Boolean).length} 项
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">附件</span>
                <span className="text-gray-300">—</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
