import { useMemo, useState } from 'react';
import {
  articles,
  citywideSources,
  directorySources,
  districtProfiles,
  faqs,
  policyAuditDate,
} from './data/policies';
import type { DistrictProfile, SourceLink } from './data/policies';

const navItems = [
  { href: '#home', label: '政策首页' },
  { href: '#compare', label: '双区对比' },
  { href: '#directories', label: '园所数据' },
  { href: '#articles', label: '深度文章' },
  { href: '#faq', label: 'FAQ' },
];

const compareRows = [
  {
    label: '官方入口',
    values: districtProfiles.map((district) => district.entryLabel),
  },
  {
    label: '招生时间状态',
    values: districtProfiles.map((district) => district.admissionTime),
  },
  {
    label: '咨询渠道',
    values: districtProfiles.map((district) => district.consultation.join('；')),
  },
  {
    label: '费用提醒',
    values: districtProfiles.map((district) => district.feeNotes.join('；')),
  },
];

function FallbackImage({
  src,
  fallback,
  className,
}: {
  src: string;
  fallback: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      className={className}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src.endsWith(fallback)) return;
        image.src = fallback;
      }}
    />
  );
}

function SourceList({ sources }: { sources: SourceLink[] }) {
  return (
    <ul className="source-list">
      {sources.map((source) => (
        <li key={`${source.label}-${source.url}`}>
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
          <span>{source.publisher}</span>
          {source.publishedAt ? <small>{source.publishedAt}</small> : null}
          {source.note ? <p>{source.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}

function StatusBadge({
  status,
  label,
}: {
  status: DistrictProfile['status'];
  label: DistrictProfile['statusLabel'];
}) {
  return <span className={`status-badge ${status}`}>{label}</span>;
}

function DistrictQuickCard({ district }: { district: DistrictProfile }) {
  return (
    <article className="district-card">
      <FallbackImage src={district.image} fallback={district.fallbackImage} className="district-image" />
      <div className="district-body">
        <div className="card-heading">
          <div>
            <p className="eyebrow">{district.shortName}入园速查</p>
            <h3>{district.name}</h3>
          </div>
          <StatusBadge status={district.status} label={district.statusLabel} />
        </div>
        <p className="headline">{district.headline}</p>
        <div className="quick-grid">
          <div>
            <span>入口</span>
            <a href={district.entryUrl} target="_blank" rel="noreferrer">
              {district.entryLabel}
            </a>
          </div>
          <div>
            <span>咨询</span>
            <p>{district.consultation.join('；')}</p>
          </div>
        </div>
        <details>
          <summary>查看流程、材料和来源</summary>
          <div className="details-grid">
            <div>
              <h4>办理流程</h4>
              <ol>
                {district.flow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <div>
              <h4>常见材料</h4>
              <ul>
                {district.materials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <h4>官方来源</h4>
          <SourceList sources={district.sources} />
        </details>
      </div>
    </article>
  );
}

function App() {
  const [activeDistrict, setActiveDistrict] = useState<DistrictProfile['id']>('daxing');
  const [directoryQuery, setDirectoryQuery] = useState('');

  const selectedDistrict = districtProfiles.find((district) => district.id === activeDistrict)!;

  const filteredDirectories = useMemo(() => {
    const query = directoryQuery.trim().toLowerCase();
    return directorySources.filter((item) => {
      if (!query) return true;
      const district = districtProfiles.find((profile) => profile.id === item.districtId);
      return [item.title, item.completeness, district?.name, ...item.highlights]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [directoryQuery]);

  return (
    <main>
      <header className="site-header" id="home">
        <nav aria-label="主要导航">
          <a className="brand" href="#home">
            北京幼儿园政策工具
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>
        <section className="hero-shell">
          <div className="hero-copy">
            <p className="eyebrow">核验日期：{policyAuditDate}</p>
            <h1>2026 北京幼儿园入园政策：大兴区 + 经开区重点版</h1>
            <p className="hero-lede">
              先把家长最容易卡住的两件事讲清楚：从哪个官方入口进入，以及哪些 2026
              信息已经核验、哪些仍需等区级公告。
            </p>
            <div className="hero-actions" aria-label="重点操作">
              <a href="#compare" className="primary-action">
                查看双区对比
              </a>
              <a href="#directories" className="secondary-action">
                查园所来源
              </a>
            </div>
          </div>
          <div className="hero-side">
            <aside className="mascot-card" aria-label="Codex 宠物旺财">
              <img src="/images/wangcai-pet.png" alt="Codex 宠物旺财" />
              <div>
                <p className="eyebrow">Codex 宠物</p>
                <h2>旺财</h2>
                <p>陪你一起查政策、做决定的小龙狐。</p>
              </div>
            </aside>
            <div className="hero-panel" aria-label="核心提醒">
              <h2>今日重点</h2>
              <ul>
                <li>大兴区：2026 总招生公告未核验到可靠来源，报名时间标记待官方发布。</li>
                <li>经开区：已核验园所名录、咨询电话和 2026 新增普惠学位线索。</li>
                <li>两区入口均从北京市适龄幼儿入园服务平台分流进入。</li>
              </ul>
            </div>
          </div>
        </section>
      </header>

      <section className="section-wrap focus-section" aria-labelledby="quick-title">
        <div className="section-heading">
          <p className="eyebrow">两区速查</p>
          <h2 id="quick-title">把可操作信息放在最前面</h2>
          <p>所有未核验的 2026 字段都保持待确认状态，避免用往年安排替代今年政策。</p>
        </div>
        <div className="district-grid">
          {districtProfiles.map((district) => (
            <DistrictQuickCard district={district} key={district.id} />
          ))}
        </div>
      </section>

      <section className="section-wrap compare-section" id="compare" aria-labelledby="compare-title">
        <div className="section-heading compact">
          <p className="eyebrow">双区对比</p>
          <h2 id="compare-title">大兴 vs 经开区</h2>
        </div>
        <div className="comparison-table" role="table" aria-label="大兴区和经开区入园政策对比">
          <div className="comparison-head" role="row">
            <span role="columnheader">项目</span>
            {districtProfiles.map((district) => (
              <span role="columnheader" key={district.id}>
                {district.name}
              </span>
            ))}
          </div>
          {compareRows.map((row) => (
            <div className="comparison-row" role="row" key={row.label}>
              <span role="cell">{row.label}</span>
              {row.values.map((value, index) => (
              <p role="cell" key={`${row.label}-${districtProfiles[index].id}`}>
                  <strong>{districtProfiles[index].name}</strong>
                  {value}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap directories-section" id="directories" aria-labelledby="directories-title">
        <div className="section-heading">
          <p className="eyebrow">园所数据</p>
          <h2 id="directories-title">先看官方名录，再等招生简章</h2>
          <p>这里展示的是官方来源索引，不把未结构化的园所名单二次改写成“招生计划”。</p>
        </div>

        <div className="toolbar" aria-label="园所数据筛选">
          <div className="segmented-control">
            {districtProfiles.map((district) => (
              <button
                className={district.id === activeDistrict ? 'active' : ''}
                key={district.id}
                onClick={() => setActiveDistrict(district.id)}
                type="button"
              >
                {district.shortName}
              </button>
            ))}
          </div>
          <label>
            <span>搜索来源</span>
            <input
              value={directoryQuery}
              onChange={(event) => setDirectoryQuery(event.target.value)}
              placeholder="输入普惠、收费、名录..."
            />
          </label>
        </div>

        <div className="selected-district">
          <h3>{selectedDistrict.name}关注清单</h3>
          <ul>
            {selectedDistrict.watchItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="directory-grid">
          {filteredDirectories.map((item) => {
            const district = districtProfiles.find((profile) => profile.id === item.districtId)!;
            return (
              <article className="directory-card" key={item.title}>
                <p className="eyebrow">{district.name}</p>
                <h3>{item.title}</h3>
                <p>{item.completeness}</p>
                <div className="tag-row">
                  {item.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
                <a href={item.source.url} target="_blank" rel="noreferrer">
                  打开官方来源
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-wrap articles-section" id="articles" aria-labelledby="articles-title">
        <div className="section-heading">
          <p className="eyebrow">深度文章</p>
          <h2 id="articles-title">把政策背景讲成人话</h2>
          <p>文章重点解释口径差异和家长决策风险，具体报名仍以官方系统为准。</p>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.id}>
              <FallbackImage src={article.image} fallback={article.fallbackImage} />
              <div>
                <h3>{article.title}</h3>
                <p>{article.deck}</p>
                {article.sections.map((section) => (
                  <section key={section.heading}>
                    <h4>{section.heading}</h4>
                    <p>{section.body}</p>
                  </section>
                ))}
                <details>
                  <summary>文章来源</summary>
                  <SourceList sources={article.sources} />
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap source-section" aria-labelledby="source-title">
        <div className="section-heading compact">
          <p className="eyebrow">全市背景</p>
          <h2 id="source-title">全市政策来源</h2>
        </div>
        <SourceList sources={citywideSources} />
      </section>

      <section className="section-wrap faq-section" id="faq" aria-labelledby="faq-title">
        <div className="section-heading compact">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">常见问题</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer>
        <p>本页面为政策整理与导航工具，不替代官方报名系统、区教委通知或园所招生简章。</p>
      </footer>
    </main>
  );
}

export default App;
