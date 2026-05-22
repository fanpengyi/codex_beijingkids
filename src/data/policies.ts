export type StatusTone = 'verified' | 'pending' | 'watch';

export interface SourceLink {
  label: string;
  url: string;
  publisher: string;
  publishedAt?: string;
  note?: string;
}

export interface DistrictProfile {
  id: 'daxing' | 'etown';
  name: string;
  shortName: string;
  entryUrl: string;
  entryLabel: string;
  status: StatusTone;
  statusLabel: string;
  headline: string;
  admissionTime: string;
  flow: string[];
  materials: string[];
  feeNotes: string[];
  consultation: string[];
  watchItems: string[];
  image: string;
  fallbackImage: string;
  sources: SourceLink[];
}

export interface DirectorySource {
  districtId: DistrictProfile['id'];
  title: string;
  publishedAt: string;
  completeness: string;
  highlights: string[];
  source: SourceLink;
}

export interface Article {
  id: string;
  title: string;
  deck: string;
  image: string;
  fallbackImage: string;
  sections: {
    heading: string;
    body: string;
  }[];
  sources: SourceLink[];
}

export const policyAuditDate = '2026-05-21';

export const featuredDistricts = ['大兴区', '北京经济技术开发区'];

export const citywideSources: SourceLink[] = [
  {
    label: '北京市适龄幼儿入园服务平台',
    url: 'https://ryfw.bjedu.cn/',
    publisher: '北京市教育委员会',
    note: '全市统一入口，按所在区进入信息采集及入园流程。',
  },
  {
    label: '北京市幼儿园招生咨询电话',
    url: 'https://ryfw.bjedu.cn/pdf/zxdh.pdf?t=2',
    publisher: '北京市适龄幼儿入园服务平台',
    note: '用于核对各区咨询电话及服务时间。',
  },
  {
    label: '中华人民共和国学前教育法',
    url: 'https://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyfl/202411/t20241108_1161363.html?zbb=true',
    publisher: '教育部',
    publishedAt: '2024-11-08',
    note: '明确学前教育公益普惠方向、适龄儿童范围和禁止小学化等原则。',
  },
  {
    label: '北京市逐步推行免费学前教育方案',
    url: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/202508/t20250829_4187361.html',
    publisher: '北京市人民政府',
    publishedAt: '2025-08-29',
    note: '自 2025 年秋季学期起，减免学前一年在园儿童保育教育费。',
  },
];

export const districtProfiles: DistrictProfile[] = [
  {
    id: 'daxing',
    name: '大兴区',
    shortName: '大兴',
    entryUrl: 'https://krs.daxingedu.cn/',
    entryLabel: '大兴区适龄幼儿入园入口',
    status: 'pending',
    statusLabel: '2026 总招生公告待官方发布/核验',
    headline: '优先盯入口、名单和补助公示，报名时间不硬编。',
    admissionTime:
      '截至 2026-05-21，未核验到可靠的 2026 年大兴区幼儿园招生总公告；页面展示官方入口与可核验资料，具体网报时间以区教委公告为准。',
    flow: [
      '从北京市适龄幼儿入园服务平台选择大兴区入口。',
      '按区级系统完成信息注册、采集和意向填报。',
      '关注拟报名园所的审核、录取、公示和补录安排。',
      '非普惠民办园或托班事项，以园所和区教委当年通知为准。',
    ],
    materials: [
      '幼儿及监护人身份信息',
      '户籍、居住或房产相关证明',
      '出生医学证明及预防接种相关材料',
      '园所要求的补充材料，以当年招生简章为准',
    ],
    feeNotes: [
      '普惠性幼儿园收费和财政补助以区级公示及园所备案为准。',
      '学前一年在园儿童保育教育费减免按北京市免费学前教育方案执行。',
      '民办园收费、退费和服务性收费需查看园所公示。',
    ],
    consultation: ['学前教育科：010-81296363', '社会教育科：010-81296342'],
    watchItems: [
      '2026 年大兴区幼儿园招生工作公告',
      '2026 年普惠性幼儿园名单或补助公示',
      '托班、民办园、补录等专项安排',
    ],
    image: '/images/hero-daxing-kindergarten.png',
    fallbackImage: '/images/hero-daxing-kindergarten.svg',
    sources: [
      {
        label: '北京市适龄幼儿入园服务平台',
        url: 'https://ryfw.bjedu.cn/',
        publisher: '北京市教育委员会',
        note: '平台列出大兴区入口 krs.daxingedu.cn。',
      },
      {
        label: '大兴区教育领域公开页面',
        url: 'https://www.bjdx.gov.cn/bjsdxqrmzf/zwfw/zdly/jyly/index.html',
        publisher: '北京市大兴区人民政府',
        note: '用于追踪区级教育公开信息、普惠园和托班补助公示。',
      },
      {
        label: '2025 年大兴区幼儿园名单公示',
        url: 'https://www.bjdx.gov.cn/bjsdxqrmzf/zwfw/zdly/jyly/jyxx/2244065/index.html',
        publisher: '北京市大兴区人民政府',
        publishedAt: '2025',
        note: '作为园所基础数据来源，不等同于 2026 招生简章。',
      },
      {
        label: '北京市幼儿园招生咨询电话',
        url: 'https://ryfw.bjedu.cn/pdf/zxdh.pdf?t=2',
        publisher: '北京市适龄幼儿入园服务平台',
        note: '核对大兴区咨询电话。',
      },
    ],
  },
  {
    id: 'etown',
    name: '北京经济技术开发区',
    shortName: '经开区',
    entryUrl: 'https://ryrxdc.bda.gov.cn/',
    entryLabel: '经开区入园入托需求调查入口',
    status: 'verified',
    statusLabel: '已有 2025/2026 可核验公开资料',
    headline: '经开区需单独看：园所名录、托幼资源和新增普惠学位都有独立公开口径。',
    admissionTime:
      '截至 2026-05-21，已核验到经开区园所名录和 2026 民生实事信息；年度招生登记时间仍以经开区当年通知和系统开放状态为准。',
    flow: [
      '从北京市适龄幼儿入园服务平台选择经济技术开发区入口。',
      '进入经开区入园入托需求调查或当年招生系统。',
      '按系统要求登记幼儿信息、居住/就业/房产等材料。',
      '查看园所审核、录取、补录和托班专项安排。',
    ],
    materials: [
      '幼儿身份和出生信息',
      '家庭户籍或经开区居住相关证明',
      '监护人就业、社保、房产或租住材料，按当年系统要求提交',
      '托班需求、特殊照护或补充说明材料',
    ],
    feeNotes: [
      '经开区园所名录包含园所性质、电话、地址、收费等基础信息。',
      'F1 地块配建幼儿园计划 2026 年 9 月 1 日开园，增加 360 个普惠性学前学位。',
      '学前一年保育教育费减免按北京市统一免费学前教育方案执行。',
    ],
    consultation: ['经开区咨询电话：010-67857767'],
    watchItems: [
      '2026 年经开区入园入托调查系统开放时间',
      'F1 地块配建幼儿园开园进展',
      '托班、补录和普惠学位更新',
    ],
    image: '/images/hero-etown-kindergarten.png',
    fallbackImage: '/images/hero-etown-kindergarten.svg',
    sources: [
      {
        label: '北京市适龄幼儿入园服务平台',
        url: 'https://ryfw.bjedu.cn/',
        publisher: '北京市教育委员会',
        note: '平台列出经济技术开发区入口 ryrxdc.bda.gov.cn。',
      },
      {
        label: '北京经济技术开发区幼儿园名录及基本情况',
        url: 'https://kfqgw.beijing.gov.cn/zwgkkfq/tzgg/202506/t20250605_4106550.html',
        publisher: '北京经济技术开发区管理委员会',
        publishedAt: '2025-06-05',
        note: '包含园所性质、电话、地址、收费等信息。',
      },
      {
        label: '经开区 2026 年度为企业和居民拟办实事',
        url: 'https://kfqgw.beijing.gov.cn/zwgkkfq/ghjh/gzgh/202602/t20260213_4514435.html',
        publisher: '北京经济技术开发区管理委员会',
        publishedAt: '2026-02-13',
        note: '包含 F1 地块配建幼儿园开园计划和 360 个普惠性学前学位。',
      },
      {
        label: '北京市幼儿园招生咨询电话',
        url: 'https://ryfw.bjedu.cn/pdf/zxdh.pdf?t=2',
        publisher: '北京市适龄幼儿入园服务平台',
        note: '核对经开区咨询电话。',
      },
    ],
  },
];

export const directorySources: DirectorySource[] = [
  {
    districtId: 'daxing',
    title: '2025 年大兴区幼儿园名单公示',
    publishedAt: '2025',
    completeness: '官方名单来源，可作为 2026 择园前的基础索引；具体招生计划需等园所当年简章。',
    highlights: ['区级官方公示', '适合作为园所初筛', '不替代 2026 招生公告'],
    source: {
      label: '2025 年大兴区幼儿园名单公示',
      url: 'https://www.bjdx.gov.cn/bjsdxqrmzf/zwfw/zdly/jyly/jyxx/2244065/index.html',
      publisher: '北京市大兴区人民政府',
      publishedAt: '2025',
    },
  },
  {
    districtId: 'etown',
    title: '北京经济技术开发区幼儿园名录及基本情况',
    publishedAt: '2025-06-05',
    completeness: '官方名录，明确园所性质、电话、地址、收费等字段，适合做家长查询入口。',
    highlights: ['含园所性质', '含电话地址', '含收费信息', '截至 2025 年 6 月'],
    source: {
      label: '经开区幼儿园名录及基本情况',
      url: 'https://kfqgw.beijing.gov.cn/zwgkkfq/tzgg/202506/t20250605_4106550.html',
      publisher: '北京经济技术开发区管理委员会',
      publishedAt: '2025-06-05',
    },
  },
  {
    districtId: 'etown',
    title: 'F1 地块配建幼儿园新增学位',
    publishedAt: '2026-02-13',
    completeness: '2026 民生实事信息，适合提醒家长关注新增普惠学位释放节奏。',
    highlights: ['计划 2026-09-01 开园', '新增 360 个普惠性学前学位', '需跟踪后续招生口径'],
    source: {
      label: '经开区 2026 年民生实事',
      url: 'https://kfqgw.beijing.gov.cn/zwgkkfq/ghjh/gzgh/202602/t20260213_4514435.html',
      publisher: '北京经济技术开发区管理委员会',
      publishedAt: '2026-02-13',
    },
  },
];

export const articles: Article[] = [
  {
    id: 'why-two-districts',
    title: '为什么大兴区和经开区要分开看',
    deck: '两个区域都在北京南部，但入园入口、公开资料、托幼资源更新口径并不完全相同。',
    image: '/images/article-map.png',
    fallbackImage: '/images/article-map.svg',
    sections: [
      {
        heading: '先看入口，再看区级通知',
        body:
          '北京市适龄幼儿入园服务平台提供全市入口，但家长实际操作要进入所在区系统。大兴区对应大兴区入口，经开区对应经开区入园入托需求调查入口。',
      },
      {
        heading: '经开区有独立的资源更新线索',
        body:
          '经开区公开了截至 2025 年 6 月的幼儿园名录，并在 2026 民生实事中披露 F1 地块配建幼儿园计划开园和新增普惠学位，这些信息适合单独跟踪。',
      },
      {
        heading: '大兴区要重点等年度招生公告',
        body:
          '大兴区已有官方幼儿园名单和教育领域公开渠道，但 2026 年招生总公告若尚未核验，应在页面中明确标记待发布，避免把往年规则误写成当年政策。',
      },
    ],
    sources: citywideSources.slice(0, 2),
  },
  {
    id: 'fees-and-public-benefit',
    title: '普惠、民办与学前一年免费怎么理解',
    deck: '费用规则不能只看园所名称，还要结合普惠属性、备案收费和北京市免费学前教育方案。',
    image: '/images/article-fees.png',
    fallbackImage: '/images/article-fees.svg',
    sections: [
      {
        heading: '普惠不是免费，但价格和补助有公开口径',
        body:
          '普惠性幼儿园通常接受政府指导、备案和财政补助。家长仍需看园所公示的保育教育费、服务性收费和退费规则。',
      },
      {
        heading: '学前一年减免是全市政策',
        body:
          '北京市方案提出自 2025 年秋季学期起，减免公办和民办幼儿园学前一年在园儿童保育教育费。是否覆盖餐费、校车、特色服务等项目，应按政策和园所公示区分。',
      },
      {
        heading: '经开区名录可直接辅助比价',
        body:
          '经开区名录包含收费等字段，适合在择园前先做基础比较；大兴区则应结合园所当年招生简章和区级公示继续核对。',
      },
    ],
    sources: [citywideSources[3], directorySources[1].source],
  },
  {
    id: 'parent-checklist',
    title: '家长准备清单：哪些信息一定要等官方确认',
    deck: '报名窗口、材料上传要求、录取顺位和补录安排都可能按年度调整。',
    image: '/images/article-checklist.png',
    fallbackImage: '/images/article-checklist.svg',
    sections: [
      {
        heading: '不要提前替系统做判断',
        body:
          '页面可以提醒常见材料，但不能把未发布的 2026 时间、顺位或材料细则写死。尤其是非本市户籍、租住、托班和民办园场景，应以系统提示为准。',
      },
      {
        heading: '用“待核验”保护家长决策',
        body:
          '对于尚无官方来源的字段，应清晰显示待核验状态，并提供应关注的官方页面和咨询电话，让家长知道下一步去哪确认。',
      },
    ],
    sources: citywideSources,
  },
];

export const faqs = [
  {
    question: '2026 年大兴区报名时间是什么？',
    answer:
      '截至 2026-05-21，本应用未核验到可靠的 2026 年大兴区幼儿园招生总公告，因此不硬编时间。请优先查看大兴区入口和区教委公告。',
  },
  {
    question: '经开区和大兴区能混着报吗？',
    answer:
      '不能简单混用。北京市平台按所在区进入，两个区域的系统入口、材料口径和园所资源信息不同，应按实际居住、户籍、就业和系统要求判断。',
  },
  {
    question: '学前一年免费是不是所有费用都免？',
    answer:
      '北京市方案针对学前一年在园儿童保育教育费减免。餐费、校车、延时服务、特色服务等项目需按政策范围和园所公示另行确认。',
  },
  {
    question: '这个页面能替代官方报名系统吗？',
    answer:
      '不能。本页面是政策整理和导航工具，报名、材料提交、审核和录取都必须以官方平台、区教委通知和园所当年简章为准。',
  },
];
