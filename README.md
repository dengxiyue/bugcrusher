# Frontend Rage: The Bug Crusher 🐛💥

一个专为前端开发者设计的压力释放游戏！在紧张的工作节奏中，通过疯狂点击 bug、ticket 和会议邀请来发泄工作压力。

## 🎮 游戏特色

- **🎯 点击消除**: 使用锤子🔨、火焰🔥、炸弹💣、删除🗑️ 四种工具疯狂点击各种工作"敌人"
- **⏰ 计时挑战**: 30秒内尽可能多地消除bug，挑战自己的极限
- **📊 绩效评价**: 游戏结束后获得"企业级"绩效评价和数据统计图表
- **🔊 音效系统**: 丰富的音效反馈，让点击更有快感
- **🎨 现代化UI**: 使用 Tailwind CSS 打造的精美界面

## 🚀 快速开始

### 环境要求

- Node.js 18.0.0 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 🛠️ 技术栈

- **框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **样式**: Tailwind CSS
- **图表**: Recharts
- **音频**: Web Audio API

## 🎯 游戏玩法

1. **开始游戏**: 点击"Start Your Shift"开始30秒的疯狂点击之旅
2. **选择工具**: 使用工具栏切换不同的消除工具
3. **疯狂点击**: 屏幕上会出现各种bug、ticket、meeting，点击它们获得分数
4. **绩效评价**: 时间结束后查看你的"绩效报告"和统计数据

## 📁 项目结构

```
src/
├── components/          # React组件
│   ├── ToolBelt.tsx    # 工具栏组件
│   └── Workplace.tsx   # 主游戏区域
├── services/           # 服务层
│   └── audioService.ts # 音频服务
├── App.tsx            # 主应用组件
├── main.tsx           # 应用入口
└── index.css          # 全局样式
```

## 🎨 界面预览

- **大厅界面**: 欢迎界面，介绍游戏规则
- **游戏界面**: 主游戏区域，显示分数、时间和可点击元素
- **评价界面**: 绩效报告，包含统计图表和"幽默"的评价

## 🎵 音效说明

游戏包含丰富的音效：
- 🔨 锤击声 - 消除bug
- 🔥 燃烧声 - 销毁旧代码
- 💣 爆炸声 - 清空屏幕
- 🗑️ 删除声 - 移除ticket
- 🎯 选择声 - 切换工具

“本项目由阿里云ESA提供加速、计算和保护”
![路径](public/ali.png)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
