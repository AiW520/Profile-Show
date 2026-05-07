const staticImages = [
  '/Static/壁纸1.png',
  '/Static/壁纸2.png',
  '/Static/1.png',
  '/Static/2.png',
  '/Static/3.png',
  '/Static/4.png',
  '/Static/5.png',
  '/Static/6.png',
  '/Static/7.png',
  '/Static/8.png',
  '/Static/9.png',
  '/Static/10.png',
  '/Static/11.png',
  '/Static/12.png',
  '/Static/13.png',
  '/Static/14.png'
];

const dynamicVideos = [
  '/Dynamic/仙男.mp4',
  '/Dynamic/代码写作.mp4',
  '/Dynamic/少女粉.mp4',
  '/Dynamic/思考的少女.mp4',
  '/Dynamic/挥刀者.mp4',
  '/Dynamic/神奇幻境1.mp4',
  '/Dynamic/神奇幻境2.mp4',
  '/Dynamic/龙行少年.mp4'
];

// 从 `项目/` 目录手动提取的精编条目，包含更丰富的 longDescription、tags、外部链接与背景推荐
const curatedProjects = [
  {
    id: 'vulnkb',
    title: 'VulnKB · 代码漏洞知识库',
    description: '系统化收录常见代码安全漏洞与修复方案，覆盖 OWASP Top 10，面向前端开发者。',
    longDescription:
      'VulnKB 是一个面向开发者的代码安全知识库，收录 40+ 典型前端漏洞条目。每条目包含漏洞描述、根因分析、影响评估与修复示例，支持按风险等级与 CWE 编号检索，适合作为企业/个人的安全学习与审核参考。项目同时提供示例代码对比与可搜索索引，便于在日常开发中快速定位与复现修复方案。',
    tags: ['安全', '知识库', '前端'],
    thumbnail: '/Static/1.png',
    background: '/背景/项目背景1.png',
    url: 'https://aiw520.github.io/VulnKB/',
    repo: 'https://github.com/AiW520/VulnKB'
  },
  {
    id: 'block-learn',
    title: 'Blockchain-All Things Grow · 区块链学习平台',
    description: '中文区块链学习与资源聚合仓库，覆盖 Solidity、Fabric、DeFi、NFT 等。',
    longDescription:
      '“万物生”致力于为区块链学习者与开发者提供一站式资源：理论笔记、示例合约、工具链、在线课程与社区链接。内容从入门到工程实践覆盖全栈需求，包含智能合约安全、链上数据分析与跨链工具等实战模块，适合个人自学与课堂辅导。',
    tags: ['区块链', '教程', '开源'],
    thumbnail: '/Static/2.png',
    background: '/背景/项目背景2.png',
    url: 'https://aiw520.github.io/Block/',
    repo: 'https://github.com/AiW520/Block'
  },
  {
    id: 'truffle-test',
    title: '智能合约漏洞测试（Truffle）',
    description: '基于 Truffle 的智能合约漏洞测试集合，示范常见攻击向量与单元测试用例。',
    longDescription:
      '该仓库汇集了针对智能合约的典型漏洞测试用例（如重入、整数溢出、访问控制缺失、未初始化变量与时间依赖），并通过 Truffle 测试框架演示如何编写可复现的测试脚本。文档同时包含漏洞成因分析与修复建议，适用于安全审计练习与教学演示。',
    tags: ['智能合约', '安全', 'Truffle'],
    thumbnail: '/Static/3.png',
    background: '/背景/项目三背景图片.png',
    repo: 'https://github.com/AiW520/truffle-test',
    url: 'https://blog.csdn.net/You111801/article/details/160418261'
  },
  {
    id: 'chainmind',
    title: 'ChainMind · 智能知识库',
    description: '基于 FastAPI 与 RAG 的本地智能知识助手，实现文档检索与问答。',
    longDescription:
      'ChainMind 使用 RAG + 本地向量数据库构建文档级问答流程，支持 PDF/Markdown/TXT 上传、索引构建与检索增强回答。后端以 FastAPI 提供模型调度接口，前端整合检索结果与引用来源，适合需保护隐私或脱网运行的知识问答场景。',
    tags: ['RAG', '本地部署', '知识库'],
    thumbnail: '/Static/4.png',
    background: '/背景/项目二背景图片.png',
    repo: 'https://github.com/AiW520/ChainMind-'
  },
  {
    id: 'local-qa',
    title: '本地知识库 · AI 问答',
    description: '基于 Ollama 的本地模型部署与知识问答实现（区块链主题示例）。',
    longDescription:
      '项目示范了如何在本地环境用 Ollama（或其他本地模型）结合 LangChain、FastAPI 与 React 搭建私有知识问答系统。功能包括文档上传、分段索引、基于上下文的检索增强回答以及引用来源返回，强调隐私与可控性，适合对数据敏感的企业或个人用户。',
    tags: ['本地部署', '问答', '区块链'],
    thumbnail: '/Static/5.png',
    background: '/背景/项目创作主页背景.png',
    repo: 'https://github.com/AiW520/li-WWS',
    url: 'https://blog.csdn.net/You111801/article/details/160345773'
  },
  {
    id: 'cognitive-universe',
    title: '认知宇宙 · Cognitive Universe',
    description: '多智能体辩论与三维全息交互的 AI 协作平台，支持想法孵化流程。',
    longDescription:
      '认知宇宙通过五位角色化智能体（不同学科背景）并行生成结构化意见，结合实时 WebSocket 推送与 Three.js 驱动的全息可视化，能将讨论转化为可视星体脉冲与粒子响应。项目还包含渐进式孵化器（市场分析 → 可行性 → 方案细化 → 计划书 → 落地规划），适合研究型产品原型与多智能体协作探索。',
    tags: ['多智能体', '可视化', '协作'],
    thumbnail: '/Static/6.png',
    background: '/背景/个人品牌主页背景图片.png'
  },
  {
    id: 'devfusion',
    title: 'DevFusion Hub · 集成学习平台',
    description: '3D 交互式学习平台，星轨式学习路径与 AI 伴学设计。',
    longDescription:
      'DevFusion Hub 将学习路径可视化为“星轨”，并通过 AI 助手、实时代码沙箱与多轨并行课程设计提升学习效率。平台技术栈包含 Next.js、Three.js 与可嵌入的运行环境（Sandpack），强调从基础到面试的闭环成长路径，适用于课堂与企业内训。',
    tags: ['学习平台', '3D', 'AI'],
    thumbnail: '/Static/7.png',
    background: '/背景/项目背景.png',
    repo: 'https://github.com/AiW520/devfusion'
  }
];

const titles = [
  '镜面之境',
  '光影编年',
  '龙行少年',
  '生成律动',
  '记忆折射',
  '时间光谱',
  '静态视觉',
  '未来档案',
  '幻境序曲',
  '影像手稿',
  '算法花园',
  '声音之形',
  '视觉日记',
  '夜色航路'
];

const tagPool = ['交互', '视觉', '生成式', '实时', '影像', '声音', '装置'];

// 背景目录中的图片（静态资源位于仓库根目录的 `背景/`，在导出后复制到 out/背景）
const bgFiles = [
  '/背景/项目背景1.png',
  '/背景/项目背景2.png',
  '/背景/项目背景3.png',
  '/背景/项目一背景图片.png',
  '/背景/项目二背景图片.png',
  '/背景/项目三背景图片.png',
  '/背景/项目创作主页背景.png',
  '/背景/个人品牌主页背景图片.png',
  '/背景/个人奖项背景图片.png',
  '/背景/项目背景.png'
];

const descriptions = [
  '镜面之境：基于多通道反射与环境映射的实时视觉装置，探索物体与观察者之间的镜像关系。',
  '光影编年：用粒子与曲线灯光重构时间线，支持交互触发的可视化叙事。',
  '龙行少年：以骨骼动画与粒子特效复刻东方叙事下的动势与速度感。',
  '生成律动：利用生成模型驱动的参数化视觉，用音频映射生成实时律动场景。',
  '记忆折射：通过多层图像合成与深度模糊，表现记忆的叠加与变形。',
  '时间光谱：对影像帧的频谱分析生成色彩和形态，带来新的时间感知。',
  '静态视觉：研究静态影像在微交互下的呼吸式变化与细节引导。',
  '未来档案：以档案化界面呈现生成式内容与交互记录的沉浸式演示。',
  '幻境序曲：以 GPU 粒子与着色器构建的梦境场景，强调色彩与节奏的融合。',
  '影像手稿：将手绘草图和程序化渲染结合，生成具有手感的动态图像样式。',
  '算法花园：用规则系统与伪随机种子生成可浏览的“花园”结构。',
  '声音之形：把声音特征（谱、包络）映射为三维形状与材质变化。',
  '视觉日记：小型影像系列，强调个人叙事与日常素材的编辑玩法。',
  '夜色航路：以夜景摄影素材为基础的动态光线与粒子过渡实验。'
];

const longDescriptions = [
  '本项目通过多层反射与环境映射创建复杂的镜面关系，支持观众交互改变反射参数，旨在讨论观看者与被观看对象之间的界面感知。实现上大量使用了帧缓冲与后期合成技术。',
  '以粒子、曲线与柔性灯光构建一种时间化的叙事语言，支持音频触发与速度感控制。作品注重光影节奏的表达与用户参与的节拍感。',
  '结合骨骼动画与程序化粒子系统，打造具有东方美学的动势表现，强调速度与力道的视觉翻译，同时兼顾性能与可交互性。',
  '利用生成模型（文本或音频驱动）作为参数源，产生参数化的视觉律动；包括实时音频分析与样式迁移模块，适合演出与装置场景。',
  '通过多层图像拼贴与深度模糊技术，营造记忆堆叠的视觉效果；用户可以通过滑动与点击触发记忆片段的重组。',
  '将影像帧的频谱信息映射为色彩与运动参数，从而以新的方式感知时间与节奏；适用于声音/影像联动装置。',
  '关注静态影像在微交互中的“呼吸”效果：局部放大、色彩微调与细节引导，适合作为展览展示的沉浸入口。',
  '以档案化的界面呈现生成式内容与用户交互记录，结合检索与可视化手段，提高可探索性与叙事厚度。',
  '用 GPU 粒子与自定义着色器构建梦境式场景，强调色彩的渐变与节奏上的呼吸，适合舞台背景与大型投影。',
  '将手绘草图与程序化渲染结合，保持手工感并加入动态图层，实现既有温度又具程序性变化的影像语言。',
  '设计规则系统与伪随机种子，使得每次浏览都能生成独特的“花园”布局，支持用户在其中漫游与收集。',
  '把声音特征转译为三维形态与材质变化，从而建立视觉与听觉的直接映射关系，用于现场表演或交互展示。',
  '小型影像系列，用日常素材与个人叙事拼贴，强调剪辑节奏与色彩主题，适合个人档案展示。',
  '基于夜景素材与粒子过渡技术，打造动态光线迁移效果，适合用于封面动图与展览入口。'
];

export const projects = [
  // 先放置手工精编的真实项目条目，保证项目页优先显示这些内容
  ...curatedProjects,
  // 然后保持原有的静态图片生成的示例作品列表
  ...staticImages.map((thumb, i) => ({
    id: `project-${i + 1}`,
    title: `作品 · ${titles[i % titles.length]}`,
    // 使用 descriptions 中的详细介绍，如不存在则使用默认句
    description: descriptions[i % descriptions.length] || '跨媒介的视听实验，将算法、渲染与交互融合为可触达的叙事体验。',
    longDescription: longDescriptions[i % longDescriptions.length] || '',
    tags: [tagPool[i % tagPool.length], tagPool[(i + 2) % tagPool.length]],
    thumbnail: thumb,
    // 为保证每个项目拥有不同的背景，从一个合并池中按索引选取（优先使用背景目录图片，然后静态图片）
    background: (() => {
      const backgroundPool = [...bgFiles, ...staticImages];
      return backgroundPool[i % backgroundPool.length];
    })(),
    demo: dynamicVideos[i % dynamicVideos.length]
  }))
];

export { staticImages, dynamicVideos };

export type Project = typeof projects[number];
