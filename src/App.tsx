import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Download, ArrowUpRight, Layout, Package, ShoppingBag, Palette, ChevronRight, ExternalLink, Award, Briefcase, GraduationCap, User, X, Check, PlayCircle, Code, Zap, Layers } from 'lucide-react';

// SVG 动画展示组件
const MotionShowcase = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Animation 1: Smart Loader */}
        <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="relative w-32 h-32 flex items-center justify-center bg-stone-50 rounded-full mb-6">
            {/* 旋转的外圈 */}
            <svg className="animate-spin w-16 h-16 text-stone-200" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75 text-orange-500" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {/* 脉冲中心 */}
            <div className="absolute w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
          </div>
          <h5 className="font-bold text-stone-800 mb-2">智能加载反馈</h5>
          <p className="text-xs text-stone-500 text-center px-4 leading-relaxed">
            缓解用户等待焦虑的微交互。通过旋转与呼吸动效的结合，传递“正在处理中”的活跃状态。
          </p>
        </div>

        {/* Animation 2: Success State */}
        <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="relative w-32 h-32 flex items-center justify-center bg-green-50 rounded-full mb-6 overflow-hidden">
             <svg viewBox="0 0 52 52" className="w-16 h-16 text-green-500 relative z-10">
               <circle cx="26" cy="26" r="25" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-20" />
               <path fill="none" stroke="currentColor" strokeWidth="3" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="animate-bounce" strokeLinecap="round" strokeLinejoin="round"/>
             </svg>
             {/* 背景粒子 */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-4 border-green-100 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
             </div>
          </div>
          <h5 className="font-bold text-stone-800 mb-2">操作完成确认</h5>
          <p className="text-xs text-stone-500 text-center px-4 leading-relaxed">
            支付或提交成功后的情感化反馈。利用弹跳（Bounce）与扩散效果，增强用户的成就感与确认感。
          </p>
        </div>

        {/* Animation 3: Brand Morphing */}
        <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group">
           <div className="relative w-32 h-32 flex items-center justify-center bg-stone-900 rounded-full mb-6">
              {/* CSS 几何变换 */}
              <div className="w-12 h-12 bg-gradient-to-tr from-orange-400 to-purple-500 animate-[spin_4s_linear_infinite] rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full animate-[pulse_2s_ease-in-out_infinite]"></div>
              </div>
              <div className="absolute w-16 h-16 border border-white/20 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
           </div>
          <h5 className="font-bold text-stone-800 mb-2">品牌图形律动</h5>
          <p className="text-xs text-stone-500 text-center px-4 leading-relaxed">
            基于 CSS Keyframes 的几何变换。展示品牌标识在数字环境下的动态延展性与生命力。
          </p>
        </div>

      </div>
      
      <div className="bg-stone-50 rounded-xl p-6 border border-stone-100">
        <h4 className="text-sm font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Code size={16} className="text-orange-500"/>
          设计说明 & 技术实现
        </h4>
        <p className="text-sm text-stone-600 leading-relaxed">
          这组作品探索了 SVG 代码与 CSS3 动画在 Web 界面设计中的应用。与传统的 GIF 或视频格式相比，
          <span className="font-bold text-stone-800">SVG 动画具有无限缩放不失真、文件体积极小（KB级别）以及可通过代码实时控制交互的优势。</span>
          设计上遵循 Google Material Motion 指南，强调运动的物理规律（如缓动曲线 Easing）与连贯性，旨在以最小的性能开销实现最流畅的视觉体验。
        </p>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // 监听滚动以改变导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 锁定/解锁背景滚动
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const filters = [
    { id: 'all', label: '全部作品' },
    { id: 'brand', label: '品牌设计' },
    { id: 'layout', label: '版式设计' },
    { id: 'ecommerce', label: '电商/UI' },
    { id: 'packaging', label: '包装设计' },
  ];

  const projects = [
    {
      id: 1,
      title: "Cärole 品牌全案",
      category: "brand",
      image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=800&q=80",
      description: "环保生物基乳胶漆品牌视觉识别系统设计，包含Logo、VI应用及空间导视。",
      longDescription: "针对21世纪环保需求研发的生物基乳胶漆品牌。品牌灵感源自创始人Carol Chen对'健康人居'的执着追求。我们从深海矿物与天然树脂中提取灵感，设计了'净源因子'概念符号。色彩系统采用高明度的橙蓝撞色，象征科技与自然的完美融合。",
      tags: ["Logo Design", "VI System", "Branding"],
      gallery: [
       "https://i.postimg.cc/Dz4VCNYn/image.png",
        "https://i.postimg.cc/fT7x67r7/image.png",
        "https://i.postimg.cc/MHSnDNxP/image.png"
      ],
      features: ["品牌Logo重塑", "VI视觉识别系统手册", "线下门店导视设计", "办公用品周边延展"]
    },
    {
      id: 2,
      title: "Bark & Bite Cafe",
      category: "brand",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
      description: "宠物友好咖啡厅品牌设计。打造人宠共享的第三空间，传递活力与友好的品牌性格。",
      longDescription: "Bark & Bite 不仅是咖啡爱好者的驿站，更是毛孩子的乐园。品牌性格定位为：活力四射、热情友好、可靠贴心。Logo设计采用手绘风格的小狗形象，结合圆润的字体设计，传递出亲和力。Slogan: 'Double the Joy, One Shared Space'.",
      tags: ["Character Design", "Branding", "Space"],
      gallery: [
        "https://i.postimg.cc/PfQJH6TB/image.png",
        "https://i.postimg.cc/tJqX7j9q/image.png",
        "https://i.postimg.cc/vBzsJNf0/image.png"
      ],
      features: ["IP形象设计", "店面门头设计", "咖啡杯与包装物料", "社交媒体推广图"]
    },
    {
      id: 3,
      title: "Kupperman 电商详情页",
      category: "ecommerce",
      image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80",
      description: "功能性涂料天猫/京东详情页设计，通过可视化数据图表突显产品除醛、抗菌卖点。",
      longDescription: "为德国品牌 Kupperman 设计的电商详情页。重点在于将'FTH醛化水技术'、'0级防霉'等晦涩的技术名词转化为消费者易懂的视觉语言。采用了科技蓝与生态绿作为主色调，结合3D渲染的微观场景，直观展示产品功能。",
      tags: ["E-commerce", "UI Design", "Data Viz"],
      gallery: [
        "https://i.postimg.cc/SKf3RzRS/image.png",
        "https://i.postimg.cc/d0WMnyYn/image.png",
        "https://i.postimg.cc/DyQMBXQL/image.png"
      ],
      features: ["天猫/京东详情页长图", "产品卖点可视化图标", "营销活动Banner", "移动端适配优化"]
    },
    {
      id: 4,
      title: "版式设计",
      category: "layout",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
      description: "品牌/大型户外音乐节与生活市集/商务活动的主视觉海报及延展物料设计，色彩高饱和，极具冲击力。",
      longDescription: "针对年轻群体的'门西潮in生活节'与'理想生活节'。设计风格采用高饱和度的酸性设计（Acid Graphics）与波普艺术结合，运用大胆的撞色和扭曲的字体，表现'摆起！'、'燥热'、'狂欢'的活动氛围。复古风格：如“中秋怀旧音乐会”，使用了黑板报、霓虹灯和老式磁带元素，营造怀旧氛围 。商务风格：如“专家评审会”背景板，采用经典的深蓝金配色，稳重大气 。",
      tags: ["Poster", "Event Identity", "Typography"],
      gallery: [
        "https://i.postimg.cc/fLKvYcQW/image.png",
        "https://i.postimg.cc/V6DjJzXH/image.png",
        "https://i.postimg.cc/0NvmZzfS/image.png"
      ],
      features: ["主KV海报设计", "现场物料（手环、门票）", "社交媒体倒计时海报", "展位背景板设计"]
    },
    {
      id: 5,
      title: "包装设计",
      category: "packaging",
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80",
      description: "建材产品包装升级。传达产品特性，提升货架陈列优势。",
      longDescription: "针对Cärole品牌的涂料进行的包装升级。摒弃了传统建材包装杂乱的信息排版,大字号的英文Logo与功能卖点结合，在货架上形成强烈的视觉焦点。",
      tags: ["Packaging", "Industrial", "3D Mockup"],
      gallery: [
        "https://i.postimg.cc/XYHxzcrx/image.png",
        "https://i.postimg.cc/bJ8G04qx/image.png",
        "https://i.postimg.cc/QdHcHLMq/image.png"
      ],
      features: ["桶装标签设计", "系列化包装规范", "3D效果图渲染", "货架陈列模拟"]
    },
    {
      id: 6,
      title: "UI微动效与SVG动画",
      category: "ecommerce",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      description: "探索SVG代码与CSS动画在Web设计中的应用，打造流畅的微交互体验与品牌动效。",
      longDescription: "不仅关注静态视觉，更致力于通过动效提升产品的易用性与情感化体验。本项目展示了一系列基于 SVG 和 CSS Keyframes 实现的轻量级微交互动画，旨在以最小的性能开销实现最流畅的视觉反馈。包括加载状态、成功反馈以及品牌图形的动态演绎。",
      tags: ["SVG Animation", "Micro-interaction", "UI Motion"],
      gallery: [],
      features: ["纯代码实现无外部依赖", "SVG 矢量无限缩放", "60fps 流畅帧率", "CSS Keyframes 动画"]
    }
  ];

  const experiences = [
    {
      period: "2025.01 - 至今",
      company: "库珀曼涂料有限公司",
      role: "设计主管",
      desc: "负责品牌整体视觉规划，主导各类宣传物料创意，把控网站风格，协调部门协作确保项目交付。"
    },
    {
      period: "2024.02 - 2024.12",
      company: "星火道有限公司",
      role: "平面设计",
      desc: "负责天猫/京东店铺整体形象设计，优化详情页与推广图，提升店铺浏览量与点击率。"
    },
    {
      period: "2023.01 - 2023.12",
      company: "玖嘉元和文化传播",
      role: "平面设计",
      desc: "负责商业空间美陈设计，包括创意策划、方案撰写及节日IP美陈全案设计。"
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-orange-200">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-stone-200 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white">W</div>
            <span>WU YONGMEI</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-stone-600">
            <a href="#home" className="hover:text-orange-500 transition-colors">首页</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">关于</a>
            <a href="#works" className="hover:text-orange-500 transition-colors">作品</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">联系</a>
          </div>
          <a href="#contact" className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-orange-500 transition-colors duration-300">
            联系我
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                OPEN TO WORK 2025
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8">
                VISUAL<br/>
                <span className="text-stone-300">DESIGNER</span>
              </h1>
              <p className="text-xl md:text-2xl text-stone-600 max-w-2xl leading-relaxed">
                我是吴泳枚，一名拥有2年经验的视觉设计师。专注于品牌识别、电商视觉与包装设计，致力于通过设计解决商业问题，创造有温度的视觉体验。
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Current Role Card */}
              <div className="p-6 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-stone-400 uppercase font-bold">Current Role</p>
                    <p className="font-bold">视觉传达</p>
                  </div>
                </div>
              </div>

              {/* Core Focus Card (Replacement for Education) */}
              <div className="p-6 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                    <Layers size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-stone-400 uppercase font-bold">Core Focus</p>
                    <div className="flex gap-2 mt-2">
                        <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">Brand</span>
                        <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">UI/UX</span>
                        <span className="text-xs font-bold bg-stone-100 px-2 py-1 rounded text-stone-600">Package</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid About & Experience */}
      <section id="about" className="py-20 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">关于 & 经历</h2>
              <p className="text-stone-500">我的职业旅程与核心能力</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-sm font-bold underline decoration-orange-500 underline-offset-4 hover:text-orange-500">
              下载完整简历 <Download size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Experience Column */}
            <div className="md:col-span-2 space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="group relative p-8 bg-stone-50 rounded-3xl hover:bg-stone-900 hover:text-white transition-all duration-300 border border-stone-100">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{exp.company}</h3>
                    <span className="text-sm font-mono opacity-60 bg-stone-200 group-hover:bg-stone-800 px-2 py-1 rounded">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4 text-orange-500 font-bold">
                    <User size={18} />
                    <span>{exp.role}</span>
                  </div>
                  <p className="text-stone-600 group-hover:text-stone-300 leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Skills Column */}
            <div className="space-y-6">
              <div className="p-8 bg-orange-500 text-white rounded-3xl h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-6">核心技能</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Photoshop', 'Illustrator', 'Brand Design', 'C4D', 'Layout', 'UI Design', 'Packaging'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <div className="text-6xl font-bold mb-2">2+</div>
                  <div className="opacity-80">Years of Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-4xl font-bold">精选作品</h2>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter.id 
                      ? 'bg-stone-900 text-white shadow-lg' 
                      : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-stone-200 aspect-[4/3] mb-4 border border-stone-200">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-6 py-3 bg-white rounded-full flex items-center gap-2 text-stone-900 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 font-bold shadow-lg">
                      <span>{project.id === 6 ? '查看动效' : '查看详情'}</span>
                      {project.id === 6 ? <PlayCircle size={20} /> : <ArrowUpRight size={20} />}
                    </div>
                  </div>
                  {/* 动效作品的特殊标记 */}
                  {project.id === 6 && (
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                       <Zap size={12} className="text-yellow-400" fill="currentColor"/> 
                       Motion
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-orange-500 transition-colors">{project.title}</h3>
                    <p className="text-sm text-stone-500 mt-1 line-clamp-2">{project.description}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-stone-400 border border-stone-200 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedProject(null)}
          ></div>
          <div className="relative w-full max-w-5xl h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-white z-10">
              <div>
                <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                <p className="text-sm text-stone-500">{selectedProject.category.toUpperCase()} PROJECT</p>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto flex-1 p-0">
              {/* Hero Image */}
              <div className="w-full h-80 md:h-96 relative">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <div className="flex gap-3 mb-4">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium border border-white/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 p-8 md:p-12">
                {/* Left Column: Description & Content */}
                <div className="md:col-span-8 space-y-8">
                  <div>
                    <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Layout size={20} className="text-orange-500"/> 项目背景
                    </h4>
                    <p className="text-stone-600 leading-relaxed text-lg">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Special Rendering for Motion Project (ID: 6) */}
                  {selectedProject.id === 6 ? (
                    <div className="space-y-6">
                      <h4 className="text-lg font-bold flex items-center gap-2">
                        <Zap size={20} className="text-orange-500"/> 动效演示
                      </h4>
                      {/* Embed Motion Component */}
                      <MotionShowcase />
                    </div>
                  ) : (
                    /* Default Gallery for Other Projects */
                    <div className="space-y-6">
                      <h4 className="text-lg font-bold flex items-center gap-2">
                        <Palette size={20} className="text-orange-500"/> 设计展示
                      </h4>
                      <div className="grid grid-cols-1 gap-6">
                         {selectedProject.gallery && selectedProject.gallery.map((img, idx) => (
                           <div key={idx} className="bg-stone-100 rounded-xl overflow-hidden border border-stone-200 shadow-sm">
                             <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto hover:scale-105 transition-transform duration-500"/>
                           </div>
                         ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Meta Info */}
                <div className="md:col-span-4 space-y-8">
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 sticky top-6">
                    <h4 className="font-bold mb-6 text-lg">主要工作内容</h4>
                    <ul className="space-y-4">
                      {selectedProject.features && selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-stone-600">
                          <div className="mt-1 min-w-[1.25rem] h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-stone-200">
                      <button className="w-full py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-orange-500 transition-colors flex items-center justify-center gap-2">
                        联系我合作 <Mail size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-stone-900 text-white px-6 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter">
                LET'S WORK <br/>
                <span className="text-stone-500">TOGETHER.</span>
              </h2>
              <p className="text-xl text-stone-400 max-w-md mb-12">
                目前正在寻找全职平面设计机会。如果您对我的作品感兴趣，或者有任何合作意向，请随时联系我。
              </p>
              <div className="flex flex-col gap-6">
                <a href="mailto:2443589385@qq.com" className="flex items-center gap-4 text-2xl hover:text-orange-500 transition-colors group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                    <Mail size={20} />
                  </div>
                  2443589385@qq.com
                </a>
                <a href="tel:18302814318" className="flex items-center gap-4 text-2xl hover:text-orange-500 transition-colors group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                    <Phone size={20} />
                  </div>
                  18302814318
                </a>
                <div className="flex items-center gap-4 text-2xl group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-sm">WX</span>
                  </div>
                  MACC99
                </div>
              </div>
            </div>
            
            <div className="bg-stone-800 p-8 rounded-3xl self-center">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm text-stone-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-stone-900 border border-stone-700 rounded-xl p-4 focus:outline-none focus:border-orange-500 transition-colors" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm text-stone-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-stone-900 border border-stone-700 rounded-xl p-4 focus:outline-none focus:border-orange-500 transition-colors" placeholder="email@address.com" />
                </div>
                <div>
                  <label className="block text-sm text-stone-400 mb-2">Message</label>
                  <textarea className="w-full bg-stone-900 border border-stone-700 rounded-xl p-4 h-32 focus:outline-none focus:border-orange-500 transition-colors" placeholder="Tell me about your project..."></textarea>
                </div>
                <button className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors">
                  发送消息
                </button>
              </form>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-stone-500 text-sm">
            <p>© 2025 Wu Yongmei. All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer">WeChat</span>
              <span className="hover:text-white cursor-pointer">Behance</span>
              <span className="hover:text-white cursor-pointer">Instagram</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;