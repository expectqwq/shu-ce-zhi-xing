import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  BrainCircuit,
  ChevronRight,
  Clock3,
  Gauge,
  LayoutGrid,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";
import { Badge } from "./components/ui/badge";
import { Card, CardContent } from "./components/ui/card";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";

const metrics = [
  { value: "15.0s", label: "优化后最短行人等待时间" },
  { value: "6.77", label: "优化后最低驻足岛溢出值" },
  { value: "114.4", label: "优化后最低综合损失值" },
  { value: "5", label: "典型时段差异化方案" },
];

const timeline = [
  {
    id: "01",
    title: "问题识别",
    desc: "从国权路真实痛点出发，识别人车潮汐交织、固定配时失效与校园出行脆弱性。",
  },
  {
    id: "02",
    title: "问卷与观测",
    desc: "通过 235 份问卷、200 份有效样本和连续观测，提炼等待阈值、违章诱因与出行规律。",
  },
  {
    id: "03",
    title: "模型构建",
    desc: "将车辆延误、行人等待、违章指数纳入统一综合损失函数，建立三相简化模型。",
  },
  {
    id: "04",
    title: "分时段优化",
    desc: "针对早高峰、课间换场、午休高峰、晚高峰、平峰期输出五套可落地方案。",
  },
  {
    id: "05",
    title: "平台升级",
    desc: "以静态配时为初始策略，为后续 DDPG 智能体与轻量化可视化管理平台奠基。",
  },
];

const stageData = [
  {
    key: "morning",
    name: "早高峰",
    tag: "车辆重",
    intro: "主干道通勤压力显著，需在保障东西向机动车连续性的同时，缓解跨路学生通行等待。",
    plan: ["16.8s", "25.2s", "42.0s"],
    result: "综合损失由 388.8 降至 310.6，降幅 20.1%",
    wait: [
      { label: "现状", value: 31.0 },
      { label: "优化", value: 24.0 },
    ],
    overflow: [
      { label: "现状", value: 33.04 },
      { label: "优化", value: 24.57 },
    ],
  },
  {
    key: "class",
    name: "课间换场",
    tag: "行人重",
    intro: "学生跨校区移动最集中，等待时间一旦过长，违章风险会迅速上升，因此行人相位接近上界。",
    plan: ["10.0s", "14.0s", "60.0s"],
    result: "综合损失由 1130.3 降至 555.6，降幅 50.8%",
    wait: [
      { label: "现状", value: 31.0 },
      { label: "优化", value: 15.0 },
    ],
    overflow: [
      { label: "现状", value: 33.04 },
      { label: "优化", value: 15.23 },
    ],
  },
  {
    key: "lunch",
    name: "午休高峰",
    tag: "人流回潮",
    intro: "午间返校和社会车流叠加，策略延续行人优先逻辑，在安全与效率间维持高弹性。",
    plan: ["10.0s", "14.0s", "60.0s"],
    result: "综合损失由 858.0 降至 427.8，降幅 50.1%",
    wait: [
      { label: "现状", value: 31.0 },
      { label: "优化", value: 15.0 },
    ],
    overflow: [
      { label: "现状", value: 24.87 },
      { label: "优化", value: 11.5 },
    ],
  },
  {
    key: "evening",
    name: "晚高峰",
    tag: "双高峰",
    intro: "下课人流和城市晚高峰叠加，车辆与行人需求都很强，因此策略强调均衡与削峰。",
    plan: ["14.4s", "17.1s", "52.5s"],
    result: "综合损失由 593.5 降至 384.5，降幅 35.2%",
    wait: [
      { label: "现状", value: 31.0 },
      { label: "优化", value: 18.8 },
    ],
    overflow: [
      { label: "现状", value: 53.71 },
      { label: "优化", value: 30.71 },
    ],
  },
  {
    key: "flat",
    name: "平峰期",
    tag: "体验优化",
    intro: "重点解决没车也要久等的低效体验，以精细分配代替一刀切规则，减少无谓红灯。",
    plan: ["11.4s", "18.2s", "54.4s"],
    result: "综合损失由 192.1 降至 114.4，降幅 40.5%",
    wait: [
      { label: "现状", value: 31.0 },
      { label: "优化", value: 17.8 },
    ],
    overflow: [
      { label: "现状", value: 15.13 },
      { label: "优化", value: 6.77 },
    ],
  },
];

const summaryCompare = [
  { name: "早高峰", current: 388.8, optimized: 310.6 },
  { name: "课间换场", current: 1130.3, optimized: 555.6 },
  { name: "午休高峰", current: 858.0, optimized: 427.8 },
  { name: "晚高峰", current: 593.5, optimized: 384.5 },
  { name: "平峰期", current: 192.1, optimized: 114.4 },
];

const waitCompare = [
  { name: "早高峰", current: 31.0, optimized: 24.0 },
  { name: "课间换场", current: 31.0, optimized: 15.0 },
  { name: "午休高峰", current: 31.0, optimized: 15.0 },
  { name: "晚高峰", current: 31.0, optimized: 18.8 },
  { name: "平峰期", current: 31.0, optimized: 17.8 },
];

const surveyCards = [
  {
    icon: Users,
    number: "200",
    title: "有效问卷",
    desc: "问卷覆盖学生、研究生、教职工等核心通行人群，为参数校准提供现实依据。",
  },
  {
    icon: Bike,
    number: "90%",
    title: "步行 + 骑行为主导方式",
    desc: "自行车 / 共享单车占 68%，步行占 22%，明确弱势交通参与者是优化重点。",
  },
  {
    icon: Clock3,
    number: "30s",
    title: "课间平均忍耐阈值",
    desc: "课间换场最急迫，等待超过 30 秒就会显著提升焦虑和违章倾向。",
  },
  {
    icon: ShieldCheck,
    number: "85%",
    title: "支持分时段调整",
    desc: "大多数受访者明确支持动态配时，固定全天统一策略认可度较低。",
  },
];

const principles = [
  {
    title: "以人为本的控制目标",
    text: "不再只盯着机动车通行效率，而是把等待体验、违章概率与公平性同时纳入计算。",
  },
  {
    title: "可落地的工程策略",
    text: "无需新增硬件，仅基于现有信号控制器调整绿灯时长，就能形成低成本可实施方案。",
  },
  {
    title: "为强化学习预训练",
    text: "静态最优配时可直接作为智能体初始策略，支撑后续 DDPG 动态自适应控制。",
  },
];

const team = [
  "问卷设计与数据整理",
  "数学建模与求解策略",
  "仿真验证与指标分析",
  "前端展示与平台界面设计",
  "报告整合与成果表达",
];

function SectionHeader({ index, title, description }) {
  return (
    <div className="grid gap-4 md:grid-cols-[140px_1fr] md:items-start">
      <div className="text-sm tracking-[0.35em] text-stone-400">{index}</div>
      <div className="space-y-3">
        <h2 className="font-display max-w-4xl text-3xl font-semibold leading-tight text-stone-900 md:text-5xl">
          {title}
        </h2>
        <p className="max-w-3xl text-base leading-8 text-stone-600 md:text-lg">{description}</p>
      </div>
    </div>
  );
}

function TinyLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-stone-400">
      <span className="h-px w-8 bg-stone-300" />
      {children}
    </div>
  );
}

export default function App() {
  const [activeStage, setActiveStage] = useState(stageData[1].key);

  const currentStage = useMemo(
    () => stageData.find((item) => item.key === activeStage) ?? stageData[1],
    [activeStage]
  );

  return (
    <div className="min-h-screen bg-[#f3efe7] text-stone-900">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8%] top-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#d8d1c3] opacity-60 blur-3xl" />
        <div className="absolute right-[-8%] top-[20%] h-[30rem] w-[30rem] rounded-full bg-[#e7dfd1] opacity-80 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[20%] h-[24rem] w-[24rem] rounded-full bg-[#d7dfdb] opacity-60 blur-3xl" />
      </div>

      <main className="mx-auto max-w-[1500px] px-6 pb-20 pt-6 md:px-10 lg:px-14">
        <section className="rounded-[36px] border border-stone-200/70 bg-[#f8f4ec]/95 p-5 shadow-soft md:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex min-h-[78vh] flex-col justify-between gap-10">
              <div className="space-y-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="rounded-full border border-stone-300 bg-white px-4 py-1.5 text-stone-700">
                    枢策智行 · Final Showcase
                  </Badge>
                  <span className="text-sm text-stone-500">
                    Inspired by clean minimal agency storytelling
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="space-y-6"
                >
                  <TinyLabel>traffic / fairness / intelligence</TinyLabel>
                  <h1 className="font-display max-w-5xl text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-stone-900 md:text-6xl lg:text-[5.8rem]">
                    枢策智行
                    <br />
                    智能交通优化系统
                    <br />
                    结题成果展示
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-stone-600 md:text-lg">
                    本页面聚焦项目结题成果展示，系统呈现《枢策智行》在国权路校园交通场景中的调研基础、模型设计、分时段信号优化方案、核心数据改进效果，以及后续平台化与智能化升级方向。
                  </p>

                  <div className="grid gap-4 pt-2 md:max-w-3xl md:grid-cols-[1fr_auto] md:items-start">
                    <div className="rounded-[22px] border border-stone-200 bg-white/70 px-5 py-4">
                      <div className="text-xs uppercase tracking-[0.22em] text-stone-400">
                        team members
                      </div>
                      <div className="mt-3 text-sm leading-7 text-stone-700 md:text-base">
                        邱深凌、高鉴朗、尤荣煊、杨宇轩、潘孝圆、陈熙睿、王子乐、张泽瑞、朱海锋、王嵩铭
                      </div>
                    </div>
                    <div className="rounded-[22px] border border-stone-200 bg-[#f3ede2] px-5 py-4">
                      <div className="text-xs uppercase tracking-[0.22em] text-stone-400">
                        advisor
                      </div>
                      <div className="mt-3 text-base font-medium text-stone-800">孙晓光</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {metrics.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className="rounded-[26px] border border-stone-200 bg-white/80 p-5 backdrop-blur"
                  >
                    <div className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                      {item.value}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-stone-500">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[30px] border border-stone-200 bg-[#161514] p-6 text-stone-100 shadow-[0_20px_80px_rgba(20,16,10,0.18)] md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.28em] text-stone-400">
                      Project Core
                    </div>
                    <div className="mt-3 max-w-md text-2xl font-medium leading-tight md:text-3xl">
                      以结题成果为核心，完整展示调研、建模、优化与验证的项目闭环。
                    </div>
                  </div>
                  <div className="rounded-full border border-white/10 p-3">
                    <BrainCircuit className="h-5 w-5 text-stone-200" />
                  </div>
                </div>

                <div className="mt-10 grid gap-4 md:grid-cols-3">
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">
                      相位模型
                    </div>
                    <div className="mt-3 text-lg font-medium">
                      三相交通组织模型与时段化控制对象
                    </div>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">
                      信号约束
                    </div>
                    <div className="mt-3 text-lg font-medium">
                      周期与相位约束明确，满足工程实施条件
                    </div>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">
                      优化目标
                    </div>
                    <div className="mt-3 text-lg font-medium">
                      以综合损失最小化衡量成果提升幅度
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[28px] border border-stone-200 bg-[#ede7da] p-5">
                  <MapPinned className="h-5 w-5 text-stone-700" />
                  <div className="mt-5 text-sm uppercase tracking-[0.24em] text-stone-500">
                    site
                  </div>
                  <div className="mt-2 text-2xl font-medium leading-tight">
                    国权路 · 邯郸路交叉口至复旦南区
                  </div>
                </div>
                <div className="rounded-[28px] border border-stone-200 bg-white p-5">
                  <Gauge className="h-5 w-5 text-stone-700" />
                  <div className="mt-5 text-sm uppercase tracking-[0.24em] text-stone-500">
                    future
                  </div>
                  <div className="mt-2 text-2xl font-medium leading-tight">
                    DDPG 智能体 + 管理平台闭环升级
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <SectionHeader
            index="01"
            title="本项目按照问题识别、调研分析、模型构建、方案优化和结果验证的步骤逐步推进。"
            description="这一部分用于总览展示结题工作的整体路径：从研究背景与现实问题出发，经由调研、建模、优化与验证，最终形成具有可实施性的交通治理成果。"
          />

          <div className="mt-16 grid gap-5 lg:grid-cols-5">
            {timeline.map((item) => (
              <div
                key={item.id}
                className="rounded-[28px] border border-stone-200 bg-white/70 p-5 backdrop-blur-sm"
              >
                <div className="text-sm tracking-[0.3em] text-stone-400">{item.id}</div>
                <div className="mt-10 text-2xl font-medium tracking-[-0.03em]">{item.title}</div>
                <p className="mt-4 text-sm leading-7 text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-8">
          <SectionHeader
            index="02"
            title="前期问卷调查和现场观察为后续交通信号优化提供了基础数据。"
            description="通过问卷与现场观察，项目识别出校园场景下步行、骑行与机动车之间的核心矛盾，并据此确定优化重点与控制方向。"
          />

          <div className="mt-16 grid gap-5 lg:grid-cols-4">
            {surveyCards.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="rounded-[30px] border border-stone-200 bg-white/80 shadow-none"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-stone-600" />
                      <div className="text-xs uppercase tracking-[0.26em] text-stone-400">
                        survey
                      </div>
                    </div>
                    <div className="mt-12 text-4xl font-semibold tracking-[-0.05em]">
                      {item.number}
                    </div>
                    <div className="mt-2 text-xl font-medium">{item.title}</div>
                    <p className="mt-4 text-sm leading-7 text-stone-600">{item.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="py-24">
          <SectionHeader
            index="03"
            title="根据不同时段的人车流特征，分别设计了五套信号配时优化方案。"
            description="针对不同时间段的人车流特征，项目分别给出最优绿灯分配方案，并展示等待时间、驻足岛溢出与综合损失等指标的改善结果。"
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
            <div className="space-y-3">
              {stageData.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveStage(item.key)}
                  className={`group flex w-full items-center justify-between rounded-[26px] border px-5 py-5 text-left transition-all ${
                    activeStage === item.key
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 bg-white/80 text-stone-800 hover:border-stone-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="text-xs uppercase tracking-[0.26em] text-stone-400">
                      {item.tag}
                    </div>
                    <div className="mt-3 text-2xl font-medium tracking-[-0.03em]">
                      {item.name}
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 transition-transform ${
                      activeStage === item.key
                        ? "translate-x-1"
                        : "text-stone-400 group-hover:translate-x-1"
                    }`}
                  />
                </button>
              ))}
            </div>

            <motion.div
              key={currentStage.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-[34px] border border-stone-200 bg-white/85 p-6 shadow-[0_14px_50px_rgba(80,60,30,0.06)] md:p-8"
            >
              <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className="rounded-full border border-stone-300 bg-[#f4eee2] px-3 py-1 text-stone-700">
                      {currentStage.tag}
                    </Badge>
                    <span className="text-sm text-stone-500">最优绿灯分配</span>
                  </div>
                  <h3 className="mt-6 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                    {currentStage.name}
                  </h3>
                  <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
                    {currentStage.intro}
                  </p>

                  <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {[
                      { label: "北向机动车", value: currentStage.plan[0] },
                      { label: "东西向机动车", value: currentStage.plan[1] },
                      { label: "行人 / 非机动车", value: currentStage.plan[2] },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[24px] border border-stone-200 bg-[#faf6ef] p-4"
                      >
                        <div className="text-xs uppercase tracking-[0.2em] text-stone-400">
                          {item.label}
                        </div>
                        <div className="mt-6 text-3xl font-semibold tracking-[-0.04em]">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 rounded-[26px] border border-stone-200 bg-stone-900 px-5 py-6 text-stone-100">
                    <div className="text-xs uppercase tracking-[0.25em] text-stone-400">
                      effect
                    </div>
                    <div className="mt-3 text-2xl font-medium leading-tight">
                      {currentStage.result}
                    </div>
                  </div>
                </div>

                <div className="grid gap-5">
                  <div className="rounded-[28px] border border-stone-200 bg-[#f7f3eb] p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-stone-400">
                      等待时间变化
                    </div>
                    <div className="mt-5 h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={currentStage.wait}>
                          <CartesianGrid vertical={false} stroke="#ddd3c2" />
                          <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#6b6258", fontSize: 12 }}
                          />
                          <YAxis
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#6b6258", fontSize: 12 }}
                          />
                          <Tooltip
                            cursor={{ fill: "rgba(80,60,20,0.04)" }}
                            contentStyle={{
                              borderRadius: 20,
                              border: "1px solid #d7cdbd",
                              background: "#fffaf4",
                            }}
                          />
                          <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                            {currentStage.wait.map((entry, index) => (
                              <Cell
                                key={`wait-cell-${index}`}
                                fill={entry.label === "现状" ? "#c4b8a7" : "#5b6d67"}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-stone-200 bg-white p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-stone-400">
                      驻足岛溢出变化
                    </div>
                    <div className="mt-5 h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={currentStage.overflow}>
                          <defs>
                            <linearGradient id="overflowFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#7e978d" stopOpacity={0.8} />
                              <stop offset="95%" stopColor="#7e978d" stopOpacity={0.08} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid vertical={false} stroke="#e3dbcf" />
                          <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#6b6258", fontSize: 12 }}
                          />
                          <YAxis
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#6b6258", fontSize: 12 }}
                          />
                          <Tooltip
                            cursor={{ stroke: "#bfb19e" }}
                            contentStyle={{
                              borderRadius: 20,
                              border: "1px solid #d7cdbd",
                              background: "#fffaf4",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#7e978d"
                            fill="url(#overflowFill)"
                            strokeWidth={2.5}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-8">
          <SectionHeader
            index="04"
            title="通过对比优化前后的关键指标，可以直观地看到方案带来的改进效果。"
            description="这一部分集中展示项目最具说服力的结题成果，以跨时段对比方式突出优化前后在整体性能与通行体验上的提升。"
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[34px] border border-stone-200 bg-white/85 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-stone-400">
                    Data comparison
                  </div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                    综合损失对比
                  </div>
                </div>
                <LayoutGrid className="h-5 w-5 text-stone-500" />
              </div>
              <div className="mt-8 h-[380px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={summaryCompare} barGap={10}>
                    <CartesianGrid vertical={false} stroke="#e0d7ca" />
                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#6b6258", fontSize: 12 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#6b6258", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 20,
                        border: "1px solid #d7cdbd",
                        background: "#fffaf4",
                      }}
                    />
                    <Bar dataKey="current" fill="#c4b8a7" radius={[10, 10, 0, 0]} />
                    <Bar dataKey="optimized" fill="#5b6d67" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-[34px] border border-stone-200 bg-[#171615] p-6 text-stone-100 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-stone-400">
                    Experience curve
                  </div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                    行人等待时间
                  </div>
                </div>
                <Waves className="h-5 w-5 text-stone-300" />
              </div>
              <div className="mt-8 h-[380px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={waitCompare}>
                    <defs>
                      <linearGradient id="currentWait" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#b7aa97" stopOpacity={0.9} />
                        <stop offset="95%" stopColor="#b7aa97" stopOpacity={0.08} />
                      </linearGradient>
                      <linearGradient id="optimizedWait" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8ea39a" stopOpacity={0.9} />
                        <stop offset="95%" stopColor="#8ea39a" stopOpacity={0.08} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.08)" />
                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#c8c0b6", fontSize: 12 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#c8c0b6", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 20,
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "#211f1c",
                        color: "#fff",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="current"
                      stroke="#b7aa97"
                      fill="url(#currentWait)"
                      strokeWidth={2.4}
                    />
                    <Area
                      type="monotone"
                      dataKey="optimized"
                      stroke="#8ea39a"
                      fill="url(#optimizedWait)"
                      strokeWidth={2.4}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <SectionHeader
            index="05"
            title="在当前优化结果的基础上，项目还预留了进一步升级为智能交通系统的空间。"
            description="除现阶段成果外，项目还具备进一步向强化学习控制、仿真联动与可视化管理平台发展的扩展空间，体现出持续迭代价值。"
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              {principles.map((item) => (
                <div key={item.title} className="rounded-[30px] border border-stone-200 bg-white/80 p-6">
                  <div className="text-2xl font-medium tracking-[-0.03em]">{item.title}</div>
                  <p className="mt-4 text-sm leading-7 text-stone-600">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6">
              <div className="rounded-[34px] border border-stone-200 bg-[#e9e1d3] p-6 md:p-8">
                <div className="text-xs uppercase tracking-[0.25em] text-stone-500">
                  Future upgrade
                </div>
                <div className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em]">
                  从分时段静态控制，走向强化学习驱动的自适应交通治理平台。
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-stone-300/70 bg-[#f6f1e8] p-5">
                    <div className="text-sm uppercase tracking-[0.22em] text-stone-400">
                      simulation
                    </div>
                    <div className="mt-3 text-xl font-medium">SUMO / VISSIM 微观仿真深化</div>
                  </div>
                  <div className="rounded-[24px] border border-stone-300/70 bg-[#f6f1e8] p-5">
                    <div className="text-sm uppercase tracking-[0.22em] text-stone-400">
                      rl agent
                    </div>
                    <div className="mt-3 text-xl font-medium">DDPG 智能体动态配时</div>
                  </div>
                  <div className="rounded-[24px] border border-stone-300/70 bg-[#f6f1e8] p-5">
                    <div className="text-sm uppercase tracking-[0.22em] text-stone-400">
                      platform
                    </div>
                    <div className="mt-3 text-xl font-medium">可视化管理平台远程下发</div>
                  </div>
                  <div className="rounded-[24px] border border-stone-300/70 bg-[#f6f1e8] p-5">
                    <div className="text-sm uppercase tracking-[0.22em] text-stone-400">
                      feedback
                    </div>
                    <div className="mt-3 text-xl font-medium">公众反馈与区域协同优化</div>
                  </div>
                </div>
              </div>

              <div className="rounded-[34px] border border-stone-200 bg-stone-900 p-6 text-stone-100 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Sparkles className="h-5 w-5 text-stone-300" />
                  <div className="text-xs uppercase tracking-[0.25em] text-stone-400">
                    teamwork / output
                  </div>
                </div>
                <div className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
                  团队分工明确，支撑了项目从调研到展示的完整交付。
                </div>
                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  {team.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-4"
                    >
                      <div className="h-2 w-2 rounded-full bg-stone-300" />
                      <span className="text-sm text-stone-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
