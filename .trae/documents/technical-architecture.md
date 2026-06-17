## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React SPA 应用"]
        A1["页面路由"]
        A2["状态管理"]
        A3["UI组件库"]
        A4["数据可视化"]
        A5["3D渲染引擎"]
    end
    subgraph "数据层"
        B["Mock数据服务"]
        B1["区块数据"]
        B2["航次数据"]
        B3["取样数据"]
        B4["设备数据"]
        B5["评估数据"]
    end
    A --> A1
    A --> A2
    A --> A3
    A --> A4
    A --> A5
    A1 --> B
    A2 --> B
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3 + CSS Variables（主题色）
- **构建工具**：Vite
- **路由方案**：React Router v6
- **状态管理**：React Context + useReducer（轻量级方案）
- **数据可视化**：Recharts（2D图表）+ Three.js/@react-three/fiber（3D场景）
- **图标库**：Lucide React
- **数据来源**：Mock数据（本地JSON + Context模拟API）
- **字体**：Rajdhani（标题）+ Noto Sans SC（正文）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 仪表盘总览页 |
| /blocks | 调查区块列表页 |
| /blocks/:id | 区块详情页 |
| /blocks/new | 新建区块页 |
| /voyages | 航次计划列表页 |
| /voyages/:id | 航次详情页 |
| /voyages/new | 新建航次页 |
| /sampling | 海底取样列表页 |
| /sampling/:id | 取样详情页 |
| /sampling/new | 新建取样页 |
| /sampling/:id/analysis | 样品分析页 |
| /data/topography | 地形测量数据页 |
| /data/ctd | 温盐深数据页 |
| /data/environment | 环境基线调查页 |
| /equipment | 设备列表页 |
| /equipment/rov | 水下机器人管理页 |
| /equipment/maintenance | 设备维护页 |
| /assessment | 资源评估列表页 |
| /assessment/:id | 评估详情页 |
| /assessment/new | 新建评估页 |
| /reports | 报告列表页 |
| /reports/generate | 生成报告页 |
| /reports/:id/preview | 报告预览页 |

## 4. API定义

本项目为纯前端应用，使用Mock数据。数据结构定义如下：

### 4.1 区块数据模型

```typescript
interface Block {
  id: string;
  name: string;
  code: string;
  status: 'planned' | 'surveying' | 'sampled' | 'evaluated' | 'completed';
  area: number;
  areaUnit: string;
  coordinates: { lat: number; lng: number }[];
  waterDepth: { min: number; max: number; unit: string };
  region: string;
  responsiblePerson: string;
  createdAt: string;
  updatedAt: string;
  relatedVoyages: string[];
  sampleCount: number;
  resourceEstimate?: string;
}
```

### 4.2 航次数据模型

```typescript
interface Voyage {
  id: string;
  code: string;
  name: string;
  blockId: string;
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  vessel: string;
  captain: string;
  crew: string[];
  tasks: VoyageTask[];
  logs: VoyageLog[];
  equipment: string[];
}

interface VoyageTask {
  id: string;
  name: string;
  type: 'sampling' | 'survey' | 'ctd' | 'rov' | 'environment';
  status: 'pending' | 'in_progress' | 'completed';
  assignee: string;
}

interface VoyageLog {
  id: string;
  timestamp: string;
  type: 'departure' | 'arrival' | 'sampling' | 'measurement' | 'equipment' | 'weather' | 'other';
  content: string;
  author: string;
}
```

### 4.3 取样数据模型

```typescript
interface Sample {
  id: string;
  code: string;
  type: 'polymetallic_nodule' | 'sulfide' | 'cobalt_crust' | 'sediment';
  blockId: string;
  voyageId: string;
  location: { lat: number; lng: number; depth: number };
  samplingDate: string;
  samplingMethod: string;
  weight: number;
  weightUnit: string;
  description: string;
  analysis?: SampleAnalysis;
}

interface SampleAnalysis {
  id: string;
  sampleId: string;
  mineralComposition: { name: string; percentage: number }[];
  elementContent: { element: string; value: number; unit: string }[];
  physicalProperties: { property: string; value: number; unit: string }[];
  analyzedAt: string;
  analyst: string;
}
```

### 4.4 设备数据模型

```typescript
interface Equipment {
  id: string;
  code: string;
  name: string;
  type: 'rov' | 'ctd' | 'grab' | 'corer' | 'multi_beam' | 'side_scan' | 'other';
  status: 'online' | 'offline' | 'maintenance' | 'deployed';
  currentVoyage?: string;
  specifications: Record<string, string>;
  lastMaintenance: string;
  nextMaintenance: string;
  maintenanceRecords: MaintenanceRecord[];
}

interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'routine' | 'repair' | 'calibration';
  content: string;
  technician: string;
  cost: number;
}
```

### 4.5 资源评估数据模型

```typescript
interface Assessment {
  id: string;
  code: string;
  blockId: string;
  method: 'volumetric' | 'geostatistical' | 'analogue';
  status: 'draft' | 'reviewing' | 'approved';
  parameters: Record<string, number>;
  result: {
    totalResource: number;
    unit: string;
    confidence: 'low' | 'medium' | 'high';
    confidenceInterval: { lower: number; upper: number };
    grade: number;
    gradeUnit: string;
  };
  assessedAt: string;
  assessor: string;
}
```

## 5. 数据模型

### 5.1 数据模型关系图

```mermaid
erDiagram
    "Block" ||--o{ "Voyage" : "has"
    "Block" ||--o{ "Sample" : "contains"
    "Block" ||--o{ "Assessment" : "evaluated_by"
    "Voyage" ||--o{ "Sample" : "collects"
    "Voyage" ||--o{ "VoyageLog" : "records"
    "Voyage" ||--o{ "Equipment" : "uses"
    "Sample" ||--o| "SampleAnalysis" : "analyzed_by"
    "Equipment" ||--o{ "MaintenanceRecord" : "maintained_by"
```
