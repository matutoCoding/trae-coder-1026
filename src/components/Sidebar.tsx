import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Ship,
  FlaskConical,
  Database,
  Cpu,
  BarChart3,
  FileText,
  ChevronLeft,
  ChevronRight,
  Anchor,
} from 'lucide-react';
import { useStore } from '@/store';

const navItems = [
  { label: '仪表盘', icon: LayoutDashboard, route: '/' },
  { label: '调查区块', icon: Map, route: '/blocks' },
  { label: '航次计划', icon: Ship, route: '/voyages' },
  { label: '海底取样', icon: FlaskConical, route: '/sampling' },
  { label: '数据采集', icon: Database, route: '/data/topography' },
  { label: '设备管理', icon: Cpu, route: '/equipment' },
  { label: '资源评估', icon: BarChart3, route: '/assessment' },
  { label: '报告生成', icon: FileText, route: '/reports' },
];

export default function Sidebar() {
  const { sidebarCollapsed, setSidebarCollapsed } = useStore();
  const location = useLocation();

  const isActive = (route: string) => {
    if (route === '/') return location.pathname === '/';
    return location.pathname.startsWith(route);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-40 flex flex-col transition-all duration-300 ease-in-out ${
        sidebarCollapsed ? 'w-16' : 'w-56'
      }`}
      style={{
        background: 'linear-gradient(180deg, #0D1F3C 0%, #0A1628 100%)',
        borderRight: '1px solid #1A3A5C',
      }}
    >
      <div className="flex items-center h-14 px-3 border-b border-[#1A3A5C]">
        <Anchor className="w-7 h-7 text-cyan-glow shrink-0" />
        {!sidebarCollapsed && (
          <span className="ml-2 font-heading text-lg font-bold text-cyan-glow tracking-wide whitespace-nowrap">
            深海勘查
          </span>
        )}
      </div>

      <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.route);
            return (
              <li key={item.route}>
                <Link
                  to={item.route}
                  className={`flex items-center gap-3 px-2.5 py-2 rounded-lg transition-all duration-200 group ${
                    active
                      ? 'bg-ocean-700 text-cyan-glow glow-cyan'
                      : 'text-gray-400 hover:bg-ocean-800 hover:text-gray-200'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      active ? 'text-cyan-glow' : 'text-gray-500 group-hover:text-gray-300'
                    }`}
                  />
                  {!sidebarCollapsed && (
                    <span className="text-sm font-body whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[#1A3A5C] p-2">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="flex items-center justify-center w-full py-2 rounded-lg text-gray-500 hover:bg-ocean-800 hover:text-gray-300 transition-colors"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>
    </aside>
  );
}
