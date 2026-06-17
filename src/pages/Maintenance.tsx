import { useStore } from '@/store';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle, Clock, Wrench, Calendar, DollarSign, User } from 'lucide-react';

const maintenanceTypeLabels: Record<string, string> = {
  routine: '例行维护', repair: '维修', calibration: '校准',
};

const maintenanceTypeColors: Record<string, { bg: string; color: string }> = {
  routine: { bg: '#1A3A5C', color: '#B0D0F0' },
  repair: { bg: '#EF444420', color: '#EF4444' },
  calibration: { bg: '#00E5CC20', color: '#00E5CC' },
};

function getDaysRemaining(next: string) {
  return Math.ceil((new Date(next).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

function getMaintenanceStatus(days: number) {
  if (days < 0) return { label: '已逾期', color: '#EF4444' };
  if (days <= 7) return { label: '即将到期', color: '#F0B429' };
  if (days <= 30) return { label: '即将到期', color: '#F0B429' };
  return { label: '正常', color: '#00E5CC' };
}

export default function Maintenance() {
  const { equipment } = useStore();

  const allRecords = equipment.flatMap((eq) =>
    eq.maintenanceRecords.map((r) => ({ ...r, equipmentName: eq.name, equipmentCode: eq.code, equipmentType: eq.type }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const maintenancePlans = equipment.map((eq) => ({
    id: eq.id,
    name: eq.name,
    code: eq.code,
    lastMaintenance: eq.lastMaintenance,
    nextMaintenance: eq.nextMaintenance,
    daysRemaining: getDaysRemaining(eq.nextMaintenance),
  })).sort((a, b) => a.daysRemaining - b.daysRemaining);

  const expiringSoon = maintenancePlans.filter((p) => p.daysRemaining > 0 && p.daysRemaining <= 30).length;
  const overdue = maintenancePlans.filter((p) => p.daysRemaining < 0).length;
  const currentMonth = new Date().getMonth();
  const completedThisMonth = allRecords.filter(
    (r) => new Date(r.date).getMonth() === currentMonth
  ).length;

  return (
    <div className="min-h-screen p-6" style={{ background: '#0A1628' }}>
      <h1 className="text-2xl font-bold mb-6" style={{ color: '#E0F0FF' }}>设备维护</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl p-4 flex items-center gap-4"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <div className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ background: '#F0B42920' }}>
            <AlertTriangle size={24} style={{ color: '#F0B429' }} />
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: '#F0B429' }}>{expiringSoon}台</div>
            <div className="text-xs" style={{ color: '#5A8AAF' }}>即将到期</div>
          </div>
        </div>
        <div className="rounded-xl p-4 flex items-center gap-4"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <div className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ background: '#EF444420' }}>
            <Clock size={24} style={{ color: '#EF4444' }} />
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: '#EF4444' }}>{overdue}台</div>
            <div className="text-xs" style={{ color: '#5A8AAF' }}>已逾期</div>
          </div>
        </div>
        <div className="rounded-xl p-4 flex items-center gap-4"
          style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <div className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ background: '#00E5CC20' }}>
            <CheckCircle size={24} style={{ color: '#00E5CC' }} />
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: '#00E5CC' }}>{completedThisMonth}次</div>
            <div className="text-xs" style={{ color: '#5A8AAF' }}>本月完成</div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: '#E0F0FF' }}>
          <Calendar size={18} style={{ color: '#00E5CC' }} /> 维护计划
        </h2>
        <div className="rounded-xl overflow-hidden" style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#0A1628' }}>
                {['设备名称', '设备编号', '上次维护', '下次维护', '剩余天数', '状态'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-medium text-xs" style={{ color: '#5A8AAF' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {maintenancePlans.map((plan) => {
                const status = getMaintenanceStatus(plan.daysRemaining);
                return (
                  <tr key={plan.id} className="transition-colors hover:opacity-80"
                    style={{ borderTop: '1px solid #1A3A5C40' }}>
                    <td className="px-4 py-3" style={{ color: '#E0F0FF' }}>{plan.name}</td>
                    <td className="px-4 py-3" style={{ color: '#5A8AAF' }}>{plan.code}</td>
                    <td className="px-4 py-3" style={{ color: '#B0D0F0' }}>{plan.lastMaintenance}</td>
                    <td className="px-4 py-3" style={{ color: '#B0D0F0' }}>{plan.nextMaintenance}</td>
                    <td className="px-4 py-3 font-medium" style={{ color: status.color }}>
                      {plan.daysRemaining > 0 ? `${plan.daysRemaining}天` : `${Math.abs(plan.daysRemaining)}天前`}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: `${status.color}20`, color: status.color }}>
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ color: '#E0F0FF' }}>
          <Wrench size={18} style={{ color: '#00E5CC' }} /> 维护记录
        </h2>
        <div className="space-y-3">
          {allRecords.map((rec) => {
            const typeCfg = maintenanceTypeColors[rec.type];
            return (
              <div key={rec.id} className="rounded-xl p-4 flex items-start gap-4"
                style={{ background: '#0D1F3C', border: '1px solid #1A3A5C' }}>
                <div className="w-2 h-2 rounded-full mt-2 shrink-0"
                  style={{ background: typeCfg.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs" style={{ color: '#5A8AAF' }}>{rec.date}</span>
                    <span className="font-medium text-sm" style={{ color: '#E0F0FF' }}>{rec.equipmentName}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded"
                      style={{ background: typeCfg.bg, color: typeCfg.color }}>
                      {maintenanceTypeLabels[rec.type]}
                    </span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: '#B0D0F0' }}>{rec.content}</p>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <span className="flex items-center gap-1" style={{ color: '#5A8AAF' }}>
                      <User size={10} /> {rec.technician}
                    </span>
                    <span className="flex items-center gap-1" style={{ color: '#F0B429' }}>
                      <DollarSign size={10} /> ¥{rec.cost.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          {allRecords.length === 0 && (
            <div className="text-center py-12 rounded-xl"
              style={{ background: '#0D1F3C', border: '1px solid #1A3A5C', color: '#5A8AAF' }}>
              暂无维护记录
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
