import { Search, Bell, User } from 'lucide-react';
import { useStore } from '@/store';

const routeTitles: Record<string, string> = {
  '/': '仪表盘',
  '/blocks': '调查区块',
  '/voyages': '航次计划',
  '/sampling': '海底取样',
  '/data/topography': '数据采集',
  '/data': '数据采集',
  '/equipment': '设备管理',
  '/assessment': '资源评估',
  '/reports': '报告生成',
};

export default function Header() {
  const { sidebarCollapsed } = useStore();

  const getPageTitle = () => {
    const path = window.location.pathname;
    if (routeTitles[path]) return routeTitles[path];
    const matchedKey = Object.keys(routeTitles)
      .filter((k) => k !== '/' && path.startsWith(k))
      .sort((a, b) => b.length - a.length)[0];
    return matchedKey ? routeTitles[matchedKey] : '深海采矿勘查系统';
  };

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-14 flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? 'left-16' : 'left-56'
      }`}
      style={{
        background: 'linear-gradient(90deg, #0D1F3C 0%, #0A1628 100%)',
        borderBottom: '1px solid #1A3A5C',
      }}
    >
      <h1 className="font-heading text-xl font-semibold text-gray-200">
        {getPageTitle()}
      </h1>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="搜索..."
            className="w-56 pl-9 pr-3 py-1.5 text-sm bg-ocean-900 border border-[#1A3A5C] rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow/30 transition-colors"
          />
        </div>

        <button className="relative p-2 rounded-lg text-gray-400 hover:bg-ocean-800 hover:text-gray-200 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-accent rounded-full animate-status-pulse" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-[#1A3A5C]">
          <div className="w-8 h-8 rounded-full bg-ocean-700 border border-[#1A3A5C] flex items-center justify-center">
            <User className="w-4 h-4 text-cyan-glow" />
          </div>
          <span className="text-sm text-gray-300 font-body">操作员</span>
        </div>
      </div>
    </header>
  );
}
