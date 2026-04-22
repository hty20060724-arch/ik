import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Brain,
  Building2,
  ChevronRight,
  CircleDot,
  Cpu,
  Database,
  Gauge,
  Microscope,
  MonitorSmartphone,
  MoonStar,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Waves,
  Wifi,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'products', label: '产品' },
  { id: 'tech', label: '技术' },
  { id: 'data', label: '数据' },
  { id: 'validation', label: '验证' },
  { id: 'barriers', label: '壁垒' },
  { id: 'finance', label: '融资' },
];

const productTabs = [
  {
    id: 'mianan',
    name: '眠安',
    tagline: '硬件层 / 便携睡眠脑电监测系统',
    icon: MonitorSmartphone,
    points: ['≤16导柔性干电极', '便携床旁脑电采集', 'AI自动分期准确率 ≥85%'],
    detail:
      '面向医院、睡眠中心与基层机构的轻量化监测终端，降低传统 PSG 的使用门槛，支持更广泛的失眠筛查与床旁评估。',
  },
  {
    id: 'mianshu',
    name: '眠枢',
    tagline: '算法层 / AI精准分型云平台',
    icon: Cpu,
    points: ['图神经网络', '多模态融合', 'NeuroCloud 神经调控云平台'],
    detail:
      '将 EEG、量表、临床指标等多源数据汇聚到云端，通过图神经网络与多模态融合进行失眠精准分型、疗效预测与临床路径推荐。',
  },
  {
    id: 'juexiao',
    name: '觉晓',
    tagline: '治疗层 / 个性化神经调控方案',
    icon: Brain,
    points: ['基于 rTMS 靶向治疗', '脑电特征定位靶点', '个体化疗程参数生成'],
    detail:
      '以脑电特征为依据，为不同失眠亚型生成个性化神经调控策略，推动从经验式治疗转向精准干预与疗效闭环管理。',
  },
];

const flowNodes = ['监测', '云端AI分型', '个性化rTMS干预', '随访管理'];

const techCards = [
  {
    title: '便携脑电 + AI分期',
    icon: Waves,
    desc: '将传统院内 PSG 的重装备流程，转化为可床旁部署的轻量化睡眠脑电监测，并以 AI 完成自动分期。',
  },
  {
    title: '图神经网络分型',
    icon: NetworkIcon,
    desc: '以图结构表达多源临床关系，融合 EEG、量表与病程信息，形成更适合失眠亚型识别的智能引擎。',
  },
  {
    title: 'rTMS 个性化调控',
    icon: Sparkles,
    desc: '依据脑电特征定位刺激靶点与参数，输出可追踪、可复盘的精准治疗方案。',
  },
];

const financeData = [
  { year: '2027', revenue: 199, margin: 50.8, install: 17 },
  { year: '2028', revenue: 545, margin: 64.6, install: 52 },
  { year: '2029', revenue: 1315, margin: 71.9, install: 122 },
  { year: '2030', revenue: 2879, margin: 76.1, install: 252 },
];

const businessModel = [
  { name: '设备销售', value: 22, desc: '10万元/台，毛利50-55%' },
  { name: 'SaaS订阅', value: 34, desc: '年度 ARR，毛利88-92%' },
  { name: '治疗授权', value: 28, desc: '按次/疗程，毛利92-95%' },
  { name: '数据服务', value: 16, desc: '项目制，毛利75-85%' },
];

const barriers = [
  { name: 'NMPA二类注册', value: 96 },
  { name: '数据网络效应', value: 90 },
  { name: '临床SOP锁定', value: 86 },
  { name: 'KOL网络壁垒', value: 88 },
  { name: '区域渠道先发', value: 82 },
];

const fundingTimeline = [
  { stage: '政府资金', amount: '500万', note: '用于研发与临床验证' },
  { stage: '天使轮', amount: '250万', note: '用于产品化与试点拓展' },
  { stage: 'A轮', amount: '1000万', note: '用于规模化装机与商业化扩张' },
];

const clinicalStats = [
  { label: '联合医院', value: 14, suffix: '家' },
  { label: '参与人数', value: 23700, suffix: '+' },
  { label: '综合准确率', value: 85, suffix: '%+' },
  { label: '安徽试点筛查', value: 6000, suffix: '+' },
];

function useInViewOnce(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

function CountUp({ value, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const visible = useInViewOnce(ref);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {current}
      {suffix}
    </span>
  );
}

function NetworkIcon({ className }) {
  return <Database className={className} />;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="mb-8 max-w-3xl">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.45em] text-[#1D9E75]/90">
        {kicker}
      </div>
      <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      {desc ? <p className="mt-4 text-base leading-8 text-slate-300 md:text-lg">{desc}</p> : null}
    </div>
  );
}

function GlassCard({ children, className = '' }) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(10,37,64,0.35)] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

function App() {
  const [activeProduct, setActiveProduct] = useState(productTabs[0]);
  const [metricMode, setMetricMode] = useState('revenue');

  const chartData = useMemo(() => {
    return financeData.map((row) => ({
      ...row,
      metric:
        metricMode === 'revenue' ? row.revenue : metricMode === 'margin' ? row.margin : row.install,
    }));
  }, [metricMode]);

  const metricMeta = {
    revenue: { label: '营收(万元)', color: '#1D9E75' },
    margin: { label: '毛利率', color: '#00C2FF' },
    install: { label: '装机量(台)', color: '#7C3AED' },
  }[metricMode];

  return (
    <div className="min-h-screen bg-[#0A2540] text-white antialiased">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0A2540]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 text-left"
          >
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#1D9E75]/15 text-[#7FE0C7] ring-1 ring-[#1D9E75]/30">
              <MoonStar className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-[0.28em]">眠鼎</div>
              <div className="text-xs tracking-[0.2em] text-slate-300">BCI精准诊疗系统</div>
            </div>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="pt-24">
        <section id="hero" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(29,158,117,0.26),transparent_38%),radial-gradient(circle_at_right,rgba(0,194,255,0.16),transparent_28%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1D9E75]/30 bg-[#1D9E75]/10 px-4 py-2 text-xs font-semibold tracking-[0.35em] text-[#8FF3D7]">
                <ShieldCheck className="h-4 w-4" />
                MEDTECH • AI • BCI
              </div>
              <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-7xl">
                眠鼎
                <span className="mt-3 block text-2xl font-medium leading-9 text-slate-200 md:text-3xl">
                  从“经验驱动”迈向“数据驱动、精准医疗”的失眠 BCI 诊疗系统
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                由蚌埠医科大学团队研发，面向中国约 3.8 亿失眠人群，以 To B 模式服务医院与睡眠健康机构，构建从监测、分型到干预和随访的全流程闭环。
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <HeroMetric value="3.8亿" label="目标人群" />
                <HeroMetric value=">85%" label="AI自动分期准确率" />
                <HeroMetric value="14家" label="联合医院" />
                <HeroMetric value="23700+" label="验证参与人数" />
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('products')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1D9E75] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(29,158,117,0.28)] transition hover:-translate-y-0.5 hover:bg-[#179168]"
                >
                  查看产品模块 <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollToSection('data')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#1D9E75]/50 hover:bg-white/10"
                >
                  查看数据大屏 <BarChart3 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <GlassCard className="relative overflow-hidden p-6">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(29,158,117,0.16),transparent_42%,rgba(0,194,255,0.12))]" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm tracking-[0.35em] text-slate-300">诊疗闭环流程</div>
                    <div className="mt-2 text-2xl font-semibold text-white">监测 → 分型 → 干预 → 随访</div>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1D9E75]/15 text-[#8FF3D7] ring-1 ring-[#1D9E75]/30">
                    <Activity className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {flowNodes.map((item, index) => (
                    <div key={item} className="flex items-center gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0A2540] text-sm font-semibold text-[#8FF3D7] ring-1 ring-[#1D9E75]/30">
                        {index + 1}
                      </div>
                      <div className="flex-1 rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-slate-100">
                        {item}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 text-center md:grid-cols-4">
                  <MiniStat label="患者" value="3.8亿" icon={MoonStar} />
                  <MiniStat label="准确率" value=">85%" icon={Gauge} />
                  <MiniStat label="医院" value="14" icon={Building2} />
                  <MiniStat label="样本" value="23700" icon={Microscope} />
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        <section id="products" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="PRODUCT SUITE"
            title="三大核心产品模块"
            desc="通过标签切换查看眠安、眠枢与觉晓的完整定位，并以动态图示串联诊疗闭环。"
          />

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-4">
              {productTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeProduct.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveProduct(tab)}
                    className={`group rounded-3xl border p-5 text-left transition duration-300 hover:-translate-y-1 ${active ? 'border-[#1D9E75]/70 bg-[#1D9E75]/12 shadow-[0_20px_50px_rgba(29,158,117,0.18)]' : 'border-white/10 bg-white/5 hover:border-[#1D9E75]/40 hover:bg-white/8'}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`grid h-12 w-12 place-items-center rounded-2xl ${active ? 'bg-[#1D9E75] text-white' : 'bg-white/8 text-[#8FF3D7]'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="text-2xl font-semibold text-white">{tab.name}</div>
                            <div className="mt-1 text-sm text-slate-300">{tab.tagline}</div>
                          </div>
                          <ChevronRight className={`h-5 w-5 transition ${active ? 'translate-x-0 text-[#8FF3D7]' : 'text-slate-500 group-hover:translate-x-1 group-hover:text-slate-200'}`} />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {tab.points.map((p) => (
                            <span key={p} className="rounded-full border border-white/10 bg-black/15 px-3 py-1 text-xs text-slate-200">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-sm tracking-[0.35em] text-[#8FF3D7]">当前模块</div>
                  <h3 className="mt-2 text-3xl font-semibold text-white">{activeProduct.name}</h3>
                </div>
                <div className="rounded-full border border-[#1D9E75]/30 bg-[#1D9E75]/10 px-4 py-2 text-sm text-[#9FF3DF]">
                  {activeProduct.tagline}
                </div>
              </div>

              <div className="mt-6 rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(29,158,117,0.18),transparent_60%)] p-6">
                <div className="grid gap-5 md:grid-cols-4">
                  {flowNodes.map((node, idx) => {
                    const activeIdx = idx <= productTabs.findIndex((p) => p.id === activeProduct.id);
                    return (
                      <div key={node} className="flex flex-col items-center text-center">
                        <div className={`grid h-12 w-12 place-items-center rounded-full border ${activeIdx ? 'border-[#1D9E75] bg-[#1D9E75] text-white' : 'border-white/15 bg-white/5 text-slate-300'}`}>
                          {idx + 1}
                        </div>
                        <div className="mt-3 text-sm font-medium text-slate-100">{node}</div>
                        {idx < flowNodes.length - 1 ? <div className="mt-4 hidden h-px w-full bg-gradient-to-r from-[#1D9E75]/70 to-transparent md:block" /> : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">{activeProduct.detail}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <FeatureBadge label="临床场景" value="医院 + 睡眠机构" />
                <FeatureBadge label="模式定位" value="To B 规模化服务" />
                <FeatureBadge label="商业目标" value="精准诊疗闭环" />
              </div>
            </GlassCard>
          </div>
        </section>

        <section id="tech" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="TECHNOLOGY"
            title="三大技术突破"
            desc="围绕监测、分型、调控三个环节，建立可落地、可验证、可规模化的脑机接口精准诊疗能力。"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {techCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <GlassCard key={card.title} className="p-6 transition duration-300 hover:-translate-y-1 hover:border-[#1D9E75]/40">
                  <div className="flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1D9E75]/15 text-[#8FF3D7] ring-1 ring-[#1D9E75]/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-4xl font-semibold text-white/10">0{index + 1}</div>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-4 text-base leading-8 text-slate-300">{card.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <section id="data" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="DATA DASHBOARD"
            title="数据大屏"
            desc="支持营收、毛利率与装机量维度切换，并展示四层商业模式收益对比。"
          />

          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm tracking-[0.35em] text-[#8FF3D7]">财务预测</div>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{metricMeta.label}趋势</h3>
                </div>
                <div className="flex gap-2 rounded-full border border-white/10 bg-black/15 p-1">
                  {[
                    { key: 'revenue', label: '营收' },
                    { key: 'margin', label: '毛利率' },
                    { key: 'install', label: '装机量' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setMetricMode(item.key)}
                      className={`rounded-full px-4 py-2 text-sm transition ${metricMode === item.key ? 'bg-[#1D9E75] text-white' : 'text-slate-300 hover:text-white'}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <defs>
                      <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={metricMeta.color} stopOpacity={0.35} />
                        <stop offset="100%" stopColor={metricMeta.color} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                    <XAxis dataKey="year" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip
                      contentStyle={{
                        background: '#07162A',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '16px',
                        color: '#E8F4FD',
                      }}
                    />
                    <Area type="monotone" dataKey="metric" stroke={metricMeta.color} fill="url(#lineFill)" strokeWidth={3} />
                    <Line type="monotone" dataKey="metric" stroke={metricMeta.color} strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard className="p-6 md:p-8">
              <div className="text-sm tracking-[0.35em] text-[#8FF3D7]">收益结构</div>
              <h3 className="mt-2 text-2xl font-semibold text-white">四层商业模式对比</h3>
              <div className="mt-6 h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      contentStyle={{
                        background: '#07162A',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '16px',
                        color: '#E8F4FD',
                      }}
                    />
                    <Pie data={businessModel} dataKey="value" innerRadius={78} outerRadius={112} paddingAngle={5}>
                      {businessModel.map((entry, idx) => (
                        <Cell key={entry.name} fill={['#1D9E75', '#00C2FF', '#7C3AED', '#F59E0B'][idx]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-3">
                {businessModel.map((item, idx) => (
                  <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: ['#1D9E75', '#00C2FF', '#7C3AED', '#F59E0B'][idx] }} />
                      <span className="text-white">{item.name}</span>
                    </div>
                    <span className="text-sm text-slate-300">{item.desc}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <GlassCard className="p-5">
              <div className="text-sm text-slate-300">设备成本</div>
              <div className="mt-2 text-3xl font-semibold text-white">↓70%+</div>
              <div className="mt-2 text-sm text-slate-300">较传统 PSG 显著降低</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-sm text-slate-300">SaaS 年费</div>
              <div className="mt-2 text-3xl font-semibold text-white">3-5 万/台</div>
              <div className="mt-2 text-sm text-slate-300">核心利润引擎</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-sm text-slate-300">临床成本</div>
              <div className="mt-2 text-3xl font-semibold text-white">效率提升</div>
              <div className="mt-2 text-sm text-slate-300">床旁监测 + 云端分型</div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-sm text-slate-300">市场空间</div>
              <div className="mt-2 text-3xl font-semibold text-white">3.8 亿</div>
              <div className="mt-2 text-sm text-slate-300">中国失眠人群</div>
            </GlassCard>
          </div>
        </section>

        <section id="validation" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="CLINICAL VALIDATION"
            title="临床验证"
            desc="通过关键数字动画，强化多中心验证与基层试点成果。"
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {clinicalStats.map((item) => (
              <GlassCard key={item.label} className="p-6">
                <div className="text-sm text-slate-300">{item.label}</div>
                <div className="mt-3 text-4xl font-semibold text-white">
                  <CountUp value={item.value} suffix={item.suffix} />
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <GlassCard className="p-6">
              <div className="text-sm tracking-[0.35em] text-[#8FF3D7]">临床数据</div>
              <div className="mt-2 text-2xl font-semibold text-white">关键指标</div>
              <div className="mt-5 space-y-3 text-slate-300">
                <StatLine label="目标人群" value="3.8亿失眠患者，就诊率仅 5%" />
                <StatLine label="临床验证" value="联合 14 家医院，参与 23,700 人，准确率 >85%" />
                <StatLine label="基层试点" value="安徽 7 所机构，筛查超 6,000 人次" />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="text-sm tracking-[0.35em] text-[#8FF3D7]">趋势展示</div>
              <div className="mt-2 text-2xl font-semibold text-white">营收 + 装机量预测</div>
              <div className="mt-5 h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financeData}>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                    <XAxis dataKey="year" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip
                      contentStyle={{
                        background: '#07162A',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '16px',
                        color: '#E8F4FD',
                      }}
                    />
                    <Bar dataKey="revenue" fill="#1D9E75" radius={[10, 10, 0, 0]} />
                    <Bar dataKey="install" fill="#00C2FF" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        </section>

        <section id="barriers" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="BARRIERS"
            title="竞争壁垒"
            desc="五层壁垒构成长期护城河：监管、数据、临床路径、学术网络与渠道先发。"
          />
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <GlassCard className="p-6 md:p-8">
              <div className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barriers} layout="vertical">
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                    <XAxis type="number" stroke="#94A3B8" />
                    <YAxis type="category" dataKey="name" stroke="#94A3B8" width={120} />
                    <Tooltip
                      contentStyle={{
                        background: '#07162A',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '16px',
                        color: '#E8F4FD',
                      }}
                    />
                    <Bar dataKey="value" fill="#1D9E75" radius={[0, 10, 10, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <div className="space-y-4">
              {[
                'NMPA 二类医疗器械注册：追赶周期 ≥18 个月',
                '装机量驱动的数据网络效应：越用越准',
                '医院标准化治疗 SOP：临床路径锁定',
                '顶尖学者 KOL 网络：学术与临床背书',
                '区域独家代理渠道：先发优势明显',
              ].map((text, index) => (
                <GlassCard key={text} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#1D9E75]/15 text-[#8FF3D7] ring-1 ring-[#1D9E75]/25">
                      {index + 1}
                    </div>
                    <div className="text-slate-200">{text}</div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section id="finance" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionTitle
            kicker="FUNDING PLAN"
            title="融资规划"
            desc="以时间线展示项目的资金推进路径与阶段性目标。"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {fundingTimeline.map((item, index) => (
              <GlassCard key={item.stage} className="relative p-6">
                <div className="absolute right-6 top-6 text-6xl font-semibold text-white/8">0{index + 1}</div>
                <div className="flex items-center gap-3 text-[#8FF3D7]">
                  <CircleDot className="h-5 w-5" />
                  <span className="text-sm tracking-[0.35em]">{item.stage}</span>
                </div>
                <div className="mt-6 text-4xl font-semibold text-white">{item.amount}</div>
                <p className="mt-4 text-base leading-8 text-slate-300">{item.note}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/10 bg-black/10">
          <div className="mx-auto max-w-7xl px-5 py-10 text-center text-slate-300 lg:px-8">
            <div className="text-2xl font-semibold text-white">眠鼎</div>
            <p className="mt-3 leading-8">面向失眠障碍的脑机接口精准诊疗系统 · 医疗科技感产品展示网站</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

function HeroMetric({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
      <div className="font-mono text-3xl font-semibold tracking-tight text-white">{value}</div>
      <div className="mt-2 text-sm text-slate-300">{label}</div>
    </div>
  );
}

function MiniStat({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left">
      <div className="flex items-center gap-2 text-slate-300">
        <Icon className="h-4 w-4 text-[#8FF3D7]" />
        <span className="text-xs tracking-[0.24em]">{label}</span>
      </div>
      <div className="mt-2 font-mono text-2xl text-white">{value}</div>
    </div>
  );
}

function FeatureBadge({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/15 px-4 py-4">
      <div className="text-xs tracking-[0.3em] text-slate-400">{label}</div>
      <div className="mt-2 text-base text-white">{value}</div>
    </div>
  );
}

function StatLine({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-[#8FF3D7]">{label}</div>
      <div className="mt-2 leading-8 text-slate-300">{value}</div>
    </div>
  );
}

export default App;
