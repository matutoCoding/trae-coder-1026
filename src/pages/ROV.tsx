import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { Bot, Anchor, Clock, Wrench, Activity, ChevronRight } from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string }> = {
  online: { label: '在线', color: '#00E5CC' },
  deployed: { label: '部署中', color: '#1A6FB5' },
  offline: { label: '离线', color: '#EF4444' },
  maintenance: { label: '维护中', color: '#F0B429' },
};

const maintenanceTypeLabels: Record<string, string> = {
  routine: '例行维护', repair: '维修', calibration: '校准',
};

export default function ROV() {
  const { equipment, voyages } = useStore();
  const rovs = equipment.filter((e) => e.type === 'rov');

  const getVoyage = (voyageId?: string) =>
    voyageId ? voyages.find((v) => v.id === voyageId) : undefined;

  return (
    <div className="min-h-screen p-6" style={{ background: '#0A1628' }}>
      <h1 className="text-2xl font-bold mb-6" style={{ color: '#E0F0FF' }}>水下机器人(ROV)管理</h1>

      <div className="space-y-6">
        {rovs.map((rov) => {
          const cfg = statusConfig[rov.status];
          const voyage = getVoyage(rov.currentVoyage);
          const recentRecords = [...rov.maintenanceRecords]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 3);

          return (
            <div key={rov.id} className="rounded-xl overflow-hidden"
              style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
              <div className="p-5">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: '#1A3A5C' }}>
                      <Bot size={40} style={{ color: '#00E5CC' }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg" style={{ color: '#E0F0FF' }}>{rov.name}</h3>
                        {rov.status === 'deployed' && (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                              style={{ background: '#1A6FB5' }} />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5"
                              style={{ background: '#1A6FB5' }} />
                          </span>
                        )}
                      </div>
                      <p className="text-xs mb-2" style={{ color: '#5A8AAF' }}>{rov.code}</p>
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          {rov.status === 'online' && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                              style={{ background: cfg.color }} />
                          )}
                          <span className="relative inline-flex rounded-full h-2 w-2"
                            style={{ background: cfg.color }} />
                        </span>
                        <span className="text-xs font-medium" style={{ color: cfg.color }}>
                          {cfg.label}
                        </span>
                        {rov.status === 'deployed' && (
                          <span className="text-xs px-2 py-0.5 rounded-full animate-pulse"
                            style={{ background: '#1A6FB530', color: '#1A6FB5', border: '1px solid #1A6FB5' }}>
                            作业中
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium mb-3 flex items-center gap-1"
                      style={{ color: '#5A8AAF' }}>
                      <Activity size={12} /> 关键参数
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(rov.specifications).map(([k, v]) => (
                        <div key={k} className="p-2 rounded-lg text-xs"
                          style={{ background: '#0A1628', border: '1px solid #1A3A5C40' }}>
                          <div style={{ color: '#5A8AAF' }}>{k}</div>
                          <div className="font-medium mt-0.5" style={{ color: '#B0D0F0' }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium mb-3 flex items-center gap-1"
                      style={{ color: '#5A8AAF' }}>
                      <Anchor size={12} /> 当前任务
                    </h4>
                    {voyage ? (
                      <div className="p-3 rounded-lg space-y-2"
                        style={{ background: '#0A1628', border: '1px solid #1A3A5C40' }}>
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#5A8AAF' }}>航次</span>
                          <span style={{ color: '#B0D0F0' }}>{voyage.code}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#5A8AAF' }}>名称</span>
                          <span style={{ color: '#00E5CC' }}>{voyage.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#5A8AAF' }}>调查船</span>
                          <span style={{ color: '#B0D0F0' }}>{voyage.vessel}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span style={{ color: '#5A8AAF' }}>周期</span>
                          <span style={{ color: '#B0D0F0' }}>{voyage.startDate} ~ {voyage.endDate}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg text-xs text-center"
                        style={{ background: '#0A1628', color: '#5A8AAF', border: '1px solid #1A3A5C40' }}>
                        当前无作业任务
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <h4 className="text-xs font-medium mb-3 flex items-center gap-1"
                  style={{ color: '#5A8AAF' }}>
                  <Clock size={12} /> 近期维护记录
                </h4>
                <div className="space-y-2">
                  {recentRecords.map((rec, idx) => (
                    <div key={rec.id} className="flex items-center gap-3 p-2 rounded-lg text-xs"
                      style={{ background: '#0A1628' }}>
                      <div className="w-2 h-2 rounded-full shrink-0"
                        style={{ background: idx === 0 ? '#00E5CC' : '#1A3A5C' }} />
                      <span style={{ color: '#5A8AAF' }}>{rec.date}</span>
                      <span className="px-1.5 py-0.5 rounded text-xs"
                        style={{
                          background: rec.type === 'repair' ? '#EF444420' : rec.type === 'calibration' ? '#00E5CC20' : '#1A3A5C',
                          color: rec.type === 'repair' ? '#EF4444' : rec.type === 'calibration' ? '#00E5CC' : '#B0D0F0',
                        }}>
                        {maintenanceTypeLabels[rec.type]}
                      </span>
                      <span className="flex-1" style={{ color: '#B0D0F0' }}>{rec.content}</span>
                      <span style={{ color: '#5A8AAF' }}>{rec.technician}</span>
                    </div>
                  ))}
                  {recentRecords.length === 0 && (
                    <div className="text-xs text-center py-2" style={{ color: '#5A8AAF' }}>暂无维护记录</div>
                  )}
                </div>
                <div className="mt-3 pt-2 flex justify-end" style={{ borderTop: '1px solid #1A3A5C' }}>
                  <Link to="/maintenance" className="flex items-center gap-1 text-xs hover:opacity-80"
                    style={{ color: '#00E5CC' }}>
                    <Wrench size={12} /> 查看全部维护记录 <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {rovs.length === 0 && (
          <div className="text-center py-20 rounded-xl"
            style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
            <Bot size={48} className="mx-auto mb-3" style={{ color: '#1A3A5C' }} />
            <p style={{ color: '#5A8AAF' }}>暂无ROV设备</p>
          </div>
        )}
      </div>
    </div>
  );
}
