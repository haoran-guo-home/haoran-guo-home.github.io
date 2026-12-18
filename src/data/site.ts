export const siteConfig = {
  name: "Haoran Guo",
  siteName: "Haoran Guo",
  role: "PhD Student, Management Science and Engineering (Tsinghua University)",
  affiliation: "Tsinghua University",
  location: "Beijing, China",
  email: "ghr24@mails.tsinghua.edu.cn",
  description: "Academic homepage for research on smart-city operations, data-driven optimization, and analytics for social good.",
  siteUrl: "https://haoran-guo-home.github.io",
  updatedAt: "December 2026",
  /** 头像：文件放在 `public/` 下；不需要照片时改为 `null` 则显示首字母占位 */
  avatarUrl: "/profile-photo.png",
};

/** 首段含导师外链时使用 HTML；首页用 set:html 渲染 */
export const bio = [
  'I am a third-year PhD student in Management Science and Engineering at Tsinghua University, where I am fortunate to be advised by <a href="https://wei-qi-home.github.io/" target="_blank" rel="noreferrer">Prof. Wei Qi</a>. Prior to my doctoral studies, I received a B.S. in Industrial Engineering from Tsinghua University in 2024. From September to December 2026, I was a visiting graduate researcher at the Cornell SC Johnson College of Business, hosted by <a href="https://alicemengqi.github.io/site/" target="_blank" rel="noreferrer">Prof. Meng Qi</a>.',
  "My research interests include smart-city operations, data-driven optimization, and analytics for social good.",
];

export const socialLinks = [
  {
    label: "Email",
    href: "mailto:ghr24@mails.tsinghua.edu.cn",
  },
  {
    label: "CV",
    href: "/haoran-guo-cv.pdf",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=mw29FU4AAAAJ&hl=zh-CN",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/haoran-guo-3a4906275/",
  },
];

/** Talks：按时间倒序；upcoming: true 的条目显示在 Upcoming 小标题下 */
export const talks = [
  { title: "Early-Career Sustainable Operations Workshop (flash talk), Boston, USA", date: "February 2027", upcoming: true },
  { title: "ASCI International Conference, Guangzhou, China", date: "January 2027", upcoming: true },
  { title: "INFORMS Annual Meeting, San Francisco, USA", date: "November 2026" },
  { title: "INFORMS Optimization Society Conference, Atlanta, USA", date: "March 2026" },
  { title: "POMS-HK International Conference, Shenzhen, China", date: "January 2026" },
  { title: "INFORMS Annual Meeting, Atlanta, USA", date: "October 2025" },
  { title: "IISE Annual Conference & Expo (online)", date: "May 2024" },
];
