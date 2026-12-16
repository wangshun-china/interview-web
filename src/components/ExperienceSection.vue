<template>
  <section id="experience" class="experience-section relative py-16">
    <div class="w-full px-8 md:px-16 lg:px-28">
      <div class="mb-8">
        <div class="mb-3 flex items-center gap-4">
          <div class="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--color-border)]"></div>
          <span class="font-mono text-sm text-[var(--color-text-muted)]">02</span>
          <div class="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--color-border)]"></div>
        </div>
        <h2 class="mb-2 text-center text-4xl font-bold md:text-5xl">
          <span class="gradient-text">实习与开源</span>
        </h2>
        <p class="text-center text-lg text-[var(--color-text-muted)]">Experience &amp; Open Source</p>
      </div>

      <div class="duo-grid">
        <div class="min-w-0 space-y-5">
          <article class="experience-card card card-elevated">
            <header class="experience-header">
              <div class="company-mark">
                <Building2 class="h-7 w-7" />
              </div>
              <div class="experience-heading">
                <div class="experience-title-row">
                  <div>
                    <h3>
                      <a
                        class="underline decoration-[var(--color-border)] underline-offset-4 hover:decoration-current"
                        href="https://iicsh.pku.edu.cn/"
                        target="_blank"
                        rel="noopener"
                      >北京大学上海临港国际科技创新中心</a>
                    </h3>
                    <p class="role">助理工程师</p>
                  </div>
                  <div class="period">
                    <CalendarDays class="h-4 w-4" />
                    <span>2026.05 - 2026.10</span>
                  </div>
                </div>
                <div class="project-name">
                  <BriefcaseBusiness class="h-4 w-4" />
                  <span>CAD Spatial Agent · 建筑图纸智能解析与自动化处理系统</span>
                </div>
              </div>
            </header>

            <div class="experience-body">
              <div class="experience-summary">
                <p>
                  分两阶段设计并交付建筑图纸智能解析系统：第一阶段完成 DWG/DXF 到标准 GIS
                  矢量数据的纯 Python 识别管线，并以桌面端 / Web / ArcGIS Pro 工具箱三种形态交付；
                  第二阶段引入 LLM 受限意图编排、人在回路审核、持久化任务队列、人工修正回流与
                  评测发布门禁，形成从自然语言操作到可靠执行、复核和持续迭代的数据闭环。
                </p>
                <div class="tech-tags">
                  <span v-for="tech in technologies" :key="tech" class="tag">{{ tech }}</span>
                </div>
              </div>

              <div class="achievement-grid">
                <div v-for="item in achievements" :key="item.title" class="achievement-item">
                  <component :is="item.icon" class="h-5 w-5" />
                  <div>
                    <h4>{{ item.title }}</h4>
                    <p>{{ item.detail }}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article class="experience-card card card-elevated">
            <header class="experience-header">
              <div class="company-mark">
                <Building2 class="h-7 w-7" />
              </div>
              <div class="experience-heading">
                <div class="experience-title-row">
                  <div>
                    <h3>
                      <a
                        class="underline decoration-[var(--color-border)] underline-offset-4 hover:decoration-current"
                        href="https://www.deep-optica.com/"
                        target="_blank"
                        rel="noopener"
                      >上海深光地球科技有限公司（Deep Optica）</a>
                    </h3>
                    <p class="role">AI 应用开发实习生</p>
                  </div>
                  <div class="period">
                    <CalendarDays class="h-4 w-4" />
                    <span>2026.10 到 2026.12</span>
                  </div>
                </div>
                <div class="project-name">
                  <BriefcaseBusiness class="h-4 w-4" />
                  <span>SkillsMaster-dev · Agent 运行时与技能复用</span>
                </div>
              </div>
            </header>

            <div class="experience-body">
              <div class="experience-summary">
                <p>
                  参与开发 SkillsMaster Agent 系统，用户可以用自然语言发起文件整理、表格汇总和报告生成等任务。
                  我负责子任务编排、运行时恢复、Web 客户端和模型接入，并完善 Skill 检索与结果验收，
                  让用户能查看执行进度、复核交付结果，并在相似任务中复用已有 Skill。
                </p>
                <div class="tech-tags">
                  <span v-for="tech in skillsMasterTechnologies" :key="tech" class="tag">{{ tech }}</span>
                </div>
              </div>

              <div class="achievement-grid">
                <div v-for="item in skillsMasterAchievements" :key="item.title" class="achievement-item">
                  <component :is="item.icon" class="h-5 w-5" />
                  <div>
                    <h4>{{ item.title }}</h4>
                    <p>{{ item.detail }}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <OpenSourceCard />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Bot, BriefcaseBusiness, Building2, CalendarDays, Gauge, Layers3, RefreshCcw } from 'lucide-vue-next'
import OpenSourceCard from './OpenSourceCard.vue'

const technologies = [
  'Python',
  'ezdxf',
  'Shapely (GEOS)',
  'PySide6',
  'OpenAI 兼容 LLM API',
  'SQLite',
  'PyInstaller',
  'GeoJSON',
]

const achievements = [
  {
    title: '空间识别与 GIS 转换',
    detail:
      '融合文本锚定、图层语义与几何拓扑，经过端点焊合、门洞封闭、精确 noding 与 polygonize 识别房间、楼梯、电梯等空间对象；固定样例中 HWYA 输出 336 个空间 / 9 个楼层，主楼输出 1146 个空间，与 QGIS 历史基线 1144 个的数量差为 2；支持 GeoJSON / Shapefile、坐标转换与属性规范化。',
    icon: Layers3,
  },
  {
    title: '批量调度与多形态交付',
    detail:
      '将处理过程拆分为 prep / worker / final 三段并支持多进程分块、失败隔离和断点续跑；内嵌 ODA 完成 DWG 静默转换，同一套核心管线复用于 PySide6 桌面端、Web 服务与 ArcGIS Pro 工具箱，并通过 PyInstaller、Docker 与 GitHub Actions / GHCR 支持离线分发和镜像交付。',
    icon: Gauge,
  },
  {
    title: '第二阶段 · LLM 意图与可靠编排',
    detail:
      '接入 OpenAI 兼容 LLM API，将自然语言指令收敛为 10 个受限意图和结构化参数，执行前展示计划并由用户确认；基于 SQLite 实现任务状态机、应用层追加式审计日志、失败诊断、取消重试与崩溃恢复，高风险步骤可挂起等待人工审核；模型不可用时自动降级到离线规则引擎。',
    icon: Bot,
  },
  {
    title: '第二阶段 · 修正回流与发布门禁',
    detail:
      '将名称、楼层、高度、几何和删除等人工修正按前后快照与规则版本结构化留存；以属性完整度、几何有效性和高度合理性计算可解释置信度，生成低置信样本复核队列；建立固定评测集、防退化门禁、规则包版本化、任务级灰度发布、一键回滚与指标看板，为后续规则和模型迭代沉淀可追溯数据。',
    icon: RefreshCcw,
  },
]

const skillsMasterTechnologies = ['Python', 'FastAPI', 'SQLite', 'DeepSeek', 'JSON Schema']

const skillsMasterAchievements = [
  {
    title: '子任务编排与断点恢复',
    detail:
      '实现按依赖调度子任务，只执行已满足依赖的节点，并对失败节点按队列重试。将运行状态和检查点写入 SQLite，支持暂停、恢复和历史查询，修复异常恢复后父流程一直等待的问题。工作流回归通过 204 项测试。',
    icon: Layers3,
  },
  {
    title: 'Web 客户端与会话自愈',
    detail:
      '通过 FastAPI 接入本地服务的 JSON Lines 协议，在 Web 端交付任务树、流式进度、人工审批、历史回放和交付卡片。完善会话保活和重连，修复短时断连后残留会话持续占用工作区的问题。',
    icon: Gauge,
  },
  {
    title: '模型接入与结构化输出',
    detail:
      '接入 DeepSeek 原生搜索，适配 Responses 和 Chat Completions 两种接口。用 JSON Schema 校验从自然语言生成的结构化任务描述，修复推理响应解码失败，并补充异常输出的重试与修复逻辑。',
    icon: Bot,
  },
  {
    title: 'Skill 复用与工具检索',
    detail:
      '重构 Skill 模块，统一 Skill 与工具的语义检索设置。向量检索不可用时，按工具名称、描述和能力加权匹配，支持中文查询与英文工具名。在固定的 10 个词法检索场景中，目标工具 8 次排首位，9 次进入前五。',
    icon: BriefcaseBusiness,
  },
  {
    title: '结果验收与运行追踪',
    detail:
      '为任务交付补齐验收证据，支持按需调用核验工具，并在修订后重新验证结果。实现运行历史查询与增量进度，便于定位工具调用、重试和恢复发生在哪个阶段。',
    icon: RefreshCcw,
  },
]
</script>

<style scoped>
.experience-section {
  background: linear-gradient(180deg, transparent, var(--color-section-veil), transparent);
}

.experience-card {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-veil);
}

.experience-header {
  display: flex;
  gap: 1rem;
  padding: 1.4rem 1.5rem;
  border-bottom: 1px solid var(--color-border-light);
  background: linear-gradient(135deg, var(--color-accent-light), var(--color-surface) 60%);
}

.company-mark {
  display: flex;
  width: 3.5rem;
  height: 3.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: var(--color-surface);
  color: var(--color-accent);
  box-shadow: var(--shadow-sm);
}

.experience-heading {
  min-width: 0;
  flex: 1;
}

.experience-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.experience-title-row h3 {
  color: var(--color-text);
  font-size: 1.35rem;
  font-weight: 800;
}

.role {
  margin-top: 0.25rem;
  color: var(--color-accent);
  font-size: 0.92rem;
  font-weight: 700;
}

.period,
.project-name {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.period {
  flex-shrink: 0;
  padding: 0.45rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-veil);
  color: var(--color-text-secondary);
  font-size: 0.82rem;
  font-weight: 700;
}

.project-name {
  margin-top: 0.75rem;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 700;
}

.project-name svg {
  color: var(--color-secondary);
}

.experience-body {
  padding: 1.5rem;
}

.experience-summary p {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.75;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}

.achievement-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  margin-top: 1.25rem;
}

.duo-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  align-items: stretch;
}

@media (min-width: 1024px) {
  .duo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.achievement-item {
  display: flex;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--color-border-light);
  border-radius: 14px;
  background: var(--color-bg-alt);
}

.achievement-item > svg {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: var(--color-accent);
}

.achievement-item h4 {
  color: var(--color-text);
  font-size: 0.9rem;
  font-weight: 800;
}

.achievement-item p {
  margin-top: 0.35rem;
  color: var(--color-text-secondary);
  font-size: 0.82rem;
  line-height: 1.65;
}

@media (max-width: 900px) {
  .experience-title-row {
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .experience-section {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .experience-header {
    padding: 1.1rem;
  }

  .company-mark {
    width: 3rem;
    height: 3rem;
  }

  .experience-title-row h3 {
    font-size: 1.1rem;
  }

  .experience-body {
    padding: 1.1rem;
  }
}
</style>
