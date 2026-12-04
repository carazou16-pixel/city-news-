import { useMemo, useState } from "react";
import heroImage from "./assets/shanghai-transit-news.png";

type IconName =
  | "arrow"
  | "bookmark"
  | "clock"
  | "compass"
  | "heart"
  | "home"
  | "menu"
  | "play"
  | "profile"
  | "search"
  | "share"
  | "spark";

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bookmark: <path d="M6.5 4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v17L12 18l-5.5 3.5z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
    heart: <path d="M20.8 5.9c-1.7-1.8-4.6-1.8-6.4 0L12 8.3 9.6 5.9a4.5 4.5 0 0 0-6.4 6.4L12 21l8.8-8.7a4.5 4.5 0 0 0 0-6.4Z" />,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5.5 9v11h13V9M9 20v-6h6v6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h11" /></>,
    play: <path d="m9 7 8 5-8 5z" />,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.3 10.8 7.4-4.5M8.3 13.2l7.4 4.5" /></>,
    spark: <><path d="m12 2 1.4 5.6L19 9l-5.6 1.4L12 16l-1.4-5.6L5 9l5.6-1.4z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  );
}

const categories = ["推荐", "科技", "商业", "文化", "城市", "观点"];

const stories = [
  {
    id: 1,
    category: "科技",
    title: "当 AI 走出屏幕：下一代智能设备正在重新理解日常",
    description: "从随身终端到城市空间，人工智能的交互方式正迎来一次安静的转向。",
    time: "12 分钟前",
    read: "6 分钟阅读",
    color: "from-[#bdd4ff] to-[#ecf3ff]",
    art: "AI",
  },
  {
    id: 2,
    category: "文化",
    title: "年轻人重新走进线下书店，不只是为了买一本书",
    description: "新的公共文化空间，正在城市街角生长。",
    time: "36 分钟前",
    read: "4 分钟阅读",
    color: "from-[#ffd99a] to-[#fff1d4]",
    art: "READ",
  },
  {
    id: 3,
    category: "商业",
    title: "小而美的品牌，如何在新消费周期里保持耐心",
    description: "告别流量神话后，长期主义有了更具体的答案。",
    time: "1 小时前",
    read: "8 分钟阅读",
    color: "from-[#c6eadc] to-[#effaf6]",
    art: "01",
  },
  {
    id: 4,
    category: "观点",
    title: "我们为什么仍然需要一份有温度的晨间新闻",
    description: "信息不只关乎速度，也关乎选择与理解。",
    time: "2 小时前",
    read: "5 分钟阅读",
    color: "from-[#e5d1ff] to-[#f6efff]",
    art: "AM",
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("推荐");
  const [activeNav, setActiveNav] = useState("首页");
  const [saved, setSaved] = useState<number[]>([2]);
  const [liked, setLiked] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  const visibleStories = useMemo(() => {
    const categoryFiltered =
      activeCategory === "推荐" ? stories : stories.filter((story) => story.category === activeCategory);
    if (!query.trim()) return categoryFiltered;
    return categoryFiltered.filter((story) =>
      `${story.title}${story.description}${story.category}`.toLowerCase().includes(query.toLowerCase()),
    );
  }, [activeCategory, query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 1800);
  }

  function toggleSave(id: number) {
    setSaved((current) => {
      const isSaved = current.includes(id);
      notify(isSaved ? "已取消收藏" : "已加入收藏");
      return isSaved ? current.filter((item) => item !== id) : [...current, id];
    });
  }

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-[#111318]">
      <header className="sticky top-0 z-30 border-b border-black/6 bg-[#f4f5f7]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button className="icon-button md:hidden" aria-label="打开菜单">
              <Icon name="menu" />
            </button>
            <a className="group flex items-center gap-2.5" href="#">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#175cff] text-white transition-transform group-hover:rotate-6">
                <Icon name="spark" size={18} />
              </span>
              <span className="text-[20px] font-extrabold tracking-[-0.04em]">此刻新闻</span>
            </a>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {["首页", "发现", "视频", "我的"].map((item) => (
              <button
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  activeNav === item ? "bg-white shadow-sm" : "text-[#6a6d75] hover:text-black"
                }`}
                key={item}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="icon-button" aria-label="搜索" onClick={() => setSearchOpen((open) => !open)}>
              <Icon name="search" />
            </button>
            <button className="hidden rounded-full bg-[#111318] px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 md:block">
              订阅早报
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="mx-auto max-w-[1180px] px-5 pb-4 md:px-8">
            <label className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white px-4 py-3 shadow-sm">
              <Icon name="search" size={19} />
              <input
                autoFocus
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#9b9da3]"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索新闻、主题或作者"
                value={query}
              />
              {query && (
                <button className="text-xs font-semibold text-[#747780]" onClick={() => setQuery("")}>
                  清除
                </button>
              )}
            </label>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-[1180px] px-5 pb-28 pt-8 md:px-8 md:pt-12">
        <section className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#175cff]">
              <span className="h-2 w-2 rounded-full bg-[#ff4a3d] shadow-[0_0_0_4px_rgba(255,74,61,.12)]" />
              2026 年 3 月 9 日 · 周一
            </div>
            <h1
              className="text-[56px] leading-[56px] font-black tracking-[-3.36px] text-balance [font-family:'Noto_Sans_SC:Black','Noto_Sans_SC',sans-serif] min-[26rem]:whitespace-nowrap"
              data-node-id="549:1327"
            >
              今天，值得发现
            </h1>
          </div>
          <p className="max-w-[310px] text-sm leading-6 text-[#777a82]">
            从世界正在发生的事里，为你挑选真正重要的部分。
          </p>
        </section>

        <div className="no-scrollbar mb-7 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                activeCategory === category
                  ? "bg-[#175cff] text-white shadow-[0_8px_20px_rgba(23,92,255,.24)]"
                  : "bg-white text-[#666a73] hover:bg-[#e9ebef]"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {activeCategory === "推荐" && !query && (
          <section className="group relative mb-10 min-h-[510px] overflow-hidden rounded-[30px] bg-[#0d1b31] md:min-h-[540px]">
            <img
              alt="上海城市交通枢纽夜景"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              src={heroImage}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,11,24,.9)_0%,rgba(4,11,24,.52)_52%,rgba(4,11,24,.05)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#061020]/80 to-transparent md:hidden" />
            <div style={{ background: "none", borderColor: "rgba(0, 0, 0, 0)", borderStyle: "none", "--figma-make-local-effect-type": "DROP_SHADOW", boxShadow: "rgba(0, 0, 0, 0.25) 0px 4px 4px 0px" }} className="relative z-10 flex min-h-[510px] max-w-[650px] flex-col justify-between p-6 text-white md:min-h-[540px] md:p-12">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur-md">今日焦点</span>
                <span className="text-xs text-white/70">城市 · 8 分钟阅读</span>
              </div>
              <div>
                <h2 className="max-w-[610px] text-[38px] font-black leading-[1.08] tracking-[-0.055em] md:text-[58px]">
                  一座城市的速度，也可以很
                  <span className="whitespace-nowrap">
                    温柔
                    <svg
                      aria-hidden="true"
                      className="ml-[0.2em] inline-block h-auto w-[1.15em] -rotate-9 align-[-0.12em]"
                      viewBox="0 0 56 48"
                    >
                      <path
                        fill="#FFE5BB"
                        d="M9 22C8 17 8 11 9 6c.3-1.5 1.8-2 3-1.1l11 8.6a29 29 0 0 1 13 .9l10-6.5c1.3-.8 2.8 0 2.8 1.5l-.2 15C51 28 52 31 51 35c-1.7 7-10.5 10-23.4 9.5C14 44 5 40 4.5 32.5 4.2 28.7 6 25 9 22Z"
                      />
                      <path fill="#ECA477" d="M12.5 10.5 20 16l-7.5 3.4a33 33 0 0 1 0-8.9Zm32.3 2.9-.2 8.2-6.2-4.4 6.4-3.8Z" />
                      <path
                        fill="none"
                        stroke="#493239"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15.5 29.5q2.5-3 5 0m15 0q2.5-3 5 0m-14 2.5 1.5 1 1.5-1M28 33c0 2-2.4 2.8-3.5 1.6m3.5-1.6c0 2 2.4 2.8 3.5 1.6"
                      />
                      <path fill="none" stroke="#D98F69" strokeLinecap="round" strokeWidth="1.6" d="m9 31 4 1m-4 2 4 .2m33-2.2-4 1m4 2-4 .2" />
                    </svg>
                  </span>
                </h2>
                <p className="mt-5 max-w-[520px] text-sm leading-7 text-white/76 md:text-base">
                  从夜间地铁到社区巴士，新的公共交通系统如何重塑我们与城市的关系。
                </p>
                <div className="mt-7 flex items-center gap-3">
                  <button
                    className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#111318] transition-transform hover:-translate-y-0.5"
                    onClick={() => notify("正在打开深度报道")}
                  >
                    阅读报道 <Icon name="arrow" size={17} />
                  </button>
                  <button
                    aria-label="喜欢这篇报道"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/25 backdrop-blur-md transition-colors ${
                      liked ? "bg-[#ff4a3d] text-white" : "bg-white/10 hover:bg-white/20"
                    }`}
                    onClick={() => setLiked((current) => !current)}
                  >
                    <Icon name="heart" size={18} filled={liked} />
                  </button>
                  <button
                    aria-label="分享"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md hover:bg-white/20"
                    onClick={() => notify("分享链接已复制")}
                  >
                    <Icon name="share" size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#8a8d95]">
                {query ? "搜索结果" : activeCategory === "推荐" ? "继续阅读" : `${activeCategory}频道`}
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.04em]">
                {query ? `“${query}”相关内容` : "编辑精选"}
              </h2>
            </div>
            <button className="hidden items-center gap-1 text-sm font-bold text-[#175cff] sm:flex">
              查看全部 <Icon name="arrow" size={16} />
            </button>
          </div>

          {visibleStories.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleStories.map((story) => {
                const isSaved = saved.includes(story.id);
                return (
                  <article
                    className="group flex min-h-[235px] flex-col rounded-[24px] bg-white p-5 shadow-[0_1px_0_rgba(17,19,24,.05)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(17,19,24,.08)] sm:flex-row sm:gap-5"
                    key={story.id}
                  >
                    <div
                      className={`relative mb-5 h-[130px] shrink-0 overflow-hidden rounded-[18px] bg-gradient-to-br ${story.color} sm:mb-0 sm:h-auto sm:w-[152px]`}
                    >
                      <span className="absolute -bottom-3 -right-2 select-none text-[54px] font-black tracking-[-0.08em] text-black/10 sm:bottom-2 sm:-right-1">
                        {story.art}
                      </span>
                      <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#111318] backdrop-blur-sm">
                        {story.category === "文化" ? <Icon name="play" size={17} /> : <Icon name="spark" size={17} />}
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-[#175cff]">{story.category}</span>
                        <button
                          aria-label={isSaved ? "取消收藏" : "收藏"}
                          className={`transition-colors ${isSaved ? "text-[#175cff]" : "text-[#a2a4a9] hover:text-[#111318]"}`}
                          onClick={() => toggleSave(story.id)}
                        >
                          <Icon name="bookmark" size={19} filled={isSaved} />
                        </button>
                      </div>
                      <h3 className="text-[19px] font-extrabold leading-[1.35] tracking-[-0.025em] group-hover:text-[#175cff]">
                        {story.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-[#7c7f87]">{story.description}</p>
                      <div className="mt-auto flex items-center gap-3 pt-4 text-[11px] font-medium text-[#a0a2a8]">
                        <span>{story.time}</span>
                        <span className="h-1 w-1 rounded-full bg-[#d0d1d4]" />
                        <span className="flex items-center gap-1">
                          <Icon name="clock" size={13} /> {story.read}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[24px] bg-white px-6 py-20 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2ff] text-[#175cff]">
                <Icon name="search" />
              </div>
              <p className="font-bold">没有找到相关内容</p>
              <p className="mt-1 text-sm text-[#8b8e95]">试试其他关键词或切换频道</p>
            </div>
          )}
        </section>
      </main>

      <nav className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-around rounded-[22px] border border-white/80 bg-white/92 px-2 py-2 shadow-[0_16px_50px_rgba(17,19,24,.18)] backdrop-blur-xl md:hidden">
        {[
          { label: "首页", icon: "home" as IconName },
          { label: "发现", icon: "compass" as IconName },
          { label: "收藏", icon: "bookmark" as IconName },
          { label: "我的", icon: "profile" as IconName },
        ].map((item) => (
          <button
            className={`flex min-w-16 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-bold transition-colors ${
              activeNav === item.label ? "bg-[#edf2ff] text-[#175cff]" : "text-[#898c94]"
            }`}
            key={item.label}
            onClick={() => {
              setActiveNav(item.label);
              if (item.label === "收藏") notify(`已收藏 ${saved.length} 篇报道`);
            }}
          >
            <Icon name={item.icon} size={20} filled={activeNav === item.label && item.label === "收藏"} />
            {item.label}
          </button>
        ))}
      </nav>

      <div
        className={`fixed left-1/2 top-24 z-50 -translate-x-1/2 rounded-full bg-[#111318] px-4 py-2.5 text-xs font-bold text-white shadow-xl transition-all ${
          toast ? "translate-y-0 opacity-100" : "-translate-y-3 pointer-events-none opacity-0"
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
