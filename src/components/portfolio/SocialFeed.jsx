import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  RefreshCw, 
  Play, 
  Heart, 
  Eye, 
  Clock, 
  Radio,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight
} from "lucide-react";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "./SocialIcons";
import { useSite } from "@/context/SiteContext";
import SocialPostModal from "./SocialPostModal";
import { toast } from "sonner";

export default function SocialFeed({ title, subtitle, showHeader = true, defaultFilter = "all" }) {
  const { data, syncSocialFeed } = useSite();
  const [filter, setFilter] = useState(defaultFilter);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const scrollRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const posts = data?.socialPosts || [];
  const agency = data?.agency || {};
  const handles = agency.handles || {
    instagram: "https://instagram.com/unforeseen.studioo",
    instagram_handle: "@unforeseen.studioo",
    tiktok: "https://tiktok.com/@unforeseen.studio",
    tiktok_handle: "@unforeseen.studio",
    youtube: "https://youtube.com/@unforeseenstudio",
    youtube_handle: "@unforeseenstudio",
  };

  const filteredPosts = filter === "all" 
    ? posts 
    : posts.filter((p) => p.platform === filter);

  const handleSyncNow = async () => {
    setIsSyncing(true);
    try {
      await syncSocialFeed();
      toast.success("Postingan Instagram, TikTok & YouTube berhasil disinkronkan otomatis!");
    } catch (err) {
      toast.error("Gagal sinkronisasi feed sosmed.");
    } finally {
      setIsSyncing(false);
    }
  };

  // Scroll Handlers for 2-column swipe
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(scrollLeft / maxScroll);
    }
  };

  const swipe = (direction) => {
    if (!scrollRef.current) return;
    const { clientWidth } = scrollRef.current;
    const scrollAmount = direction === "next" ? clientWidth * 0.85 : -clientWidth * 0.85;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const formatTimeAgo = (dateString) => {
    if (!dateString) return "Baru saja";
    try {
      const now = new Date();
      const past = new Date(dateString);
      const diffMs = now.getTime() - past.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);

      if (diffHours < 1) return "Baru saja";
      if (diffHours < 24) return `${diffHours} jam lalu`;
      if (diffDays === 1) return "Kemarin";
      if (diffDays < 7) return `${diffDays} hari lalu`;
      return past.toLocaleDateString("id-ID", { month: "short", day: "numeric" });
    } catch {
      return "Terbaru";
    }
  };

  const getPlatformMeta = (platform) => {
    switch (platform) {
      case "instagram":
        return {
          icon: <InstagramIcon size={14} className="text-pink-500" />,
          label: "Instagram",
        };
      case "tiktok":
        return {
          icon: <TikTokIcon size={14} className="text-cyan-400" />,
          label: "TikTok",
        };
      case "youtube":
        return {
          icon: <YouTubeIcon size={14} className="text-red-500" />,
          label: "YouTube",
        };
      default:
        return {
          icon: <Radio size={14} className="text-[#F5B301]" />,
          label: "Social",
        };
    }
  };

  return (
    <section id="social-feed" className="relative py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      
      {/* Design Ambient Blur Orbs */}
      <div className="design-blur-orb -left-20 top-1/4 h-96 w-96 bg-emerald-600/10 dark:bg-emerald-500/12 -z-10" />
      <div className="design-blur-orb right-10 bottom-10 h-80 w-80 bg-[#F5B301]/10 dark:bg-[#F5B301]/10 -z-10" />

      {showHeader && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/25 bg-white/80 dark:bg-[#14221A]/80 backdrop-blur-xl px-3 py-1 text-xs font-bold text-[#1D4A2F] dark:text-[#F5B301]">
                <Radio size={12} className="text-emerald-500 animate-pulse" />
                Live Automated Feed
              </span>
              <span className="text-xs text-[#5F7067] dark:text-[#7C9487]">
                Sinkronisasi Otomatis
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              POSTINGAN TERBARU <span className="gradient-green-text">AGENCY</span>
            </h2>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#5F7067] dark:text-[#A8BCB0]">
              {subtitle || "Aktivitas terbaru karya desain grafis, video reel kinetik, dan breakdown visual studio dari Instagram, TikTok, dan YouTube."}
            </p>
          </div>

          {/* Sync & 2-Column Swipe Navigation Controls */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            {/* Sync trigger button */}
            <button
              type="button"
              data-testid="sync-social-feed-button"
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="flex items-center gap-2 rounded-full border border-[#1D4A2F]/20 dark:border-[#F5B301]/30 bg-white/90 dark:bg-[#14221A] backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#1A221E] dark:text-[#F4F6F4] shadow-sm hover:border-[#1D4A2F] transition-all disabled:opacity-50"
            >
              <RefreshCw size={12} className={isSyncing ? "animate-spin text-[#F5B301]" : "text-[#1D4A2F] dark:text-[#F5B301]"} />
              <span className="hidden sm:inline">{isSyncing ? "Menyinkronkan..." : "Sinkronkan"}</span>
            </button>

            {/* Swipe Controls */}
            <div className="flex items-center gap-1.5 p-1 rounded-full border border-[#1D4A2F]/15 dark:border-[#F5B301]/25 bg-white/90 dark:bg-[#14221A] backdrop-blur-md shadow-sm">
              <button
                type="button"
                onClick={() => swipe("prev")}
                aria-label="Swipe Postingan Sebelumnya"
                className="grid h-9 w-9 place-items-center rounded-full text-[#1A221E] dark:text-[#F4F6F4] hover:bg-gradient-to-r hover:from-[#123320] hover:to-[#1D4A2F] hover:text-white transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => swipe("next")}
                aria-label="Swipe Postingan Berikutnya"
                className="grid h-9 w-9 place-items-center rounded-full text-[#1A221E] dark:text-[#F4F6F4] hover:bg-gradient-to-r hover:from-[#123320] hover:to-[#1D4A2F] hover:text-white transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Platform Filter Tabs (Warna hijau yang bergradient saat aktif) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="filter-platform-all"
            onClick={() => setFilter("all")}
            className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              filter === "all"
                ? "bg-[#F5B301] text-[#07120B] shadow-[0_2px_12px_rgba(245,179,1,0.3)] scale-102 border border-transparent"
                : "border border-white/10 bg-white/5 backdrop-blur-md text-white hover:border-white/25"
            }`}
          >
            Semua Kanal ({posts.length})
          </button>

          <button
            type="button"
            data-testid="filter-platform-instagram"
            onClick={() => setFilter("instagram")}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              filter === "instagram"
                ? "bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md"
                : "border border-white/10 bg-white/5 backdrop-blur-md text-white hover:border-white/25"
            }`}
          >
            <InstagramIcon size={13} className={filter === "instagram" ? "text-white" : "text-pink-500"} />
            <span>Instagram</span>
          </button>

          <button
            type="button"
            data-testid="filter-platform-tiktok"
            onClick={() => setFilter("tiktok")}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              filter === "tiktok"
                ? "bg-black text-[#00F2FE] border border-[#00F2FE]/50 shadow-md"
                : "border border-white/10 bg-white/5 backdrop-blur-md text-white hover:border-white/25"
            }`}
          >
            <TikTokIcon size={13} className="text-[#00F2FE]" />
            <span>TikTok</span>
          </button>

          <button
            type="button"
            data-testid="filter-platform-youtube"
            onClick={() => setFilter("youtube")}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              filter === "youtube"
                ? "bg-red-600 text-white shadow-md"
                : "border border-white/10 bg-white/5 backdrop-blur-md text-white hover:border-white/25"
            }`}
          >
            <YouTubeIcon size={13} className={filter === "youtube" ? "text-white" : "text-red-500"} />
            <span>YouTube</span>
          </button>
        </div>

        {/* Quick Follow Handles */}
        <div className="hidden lg:flex items-center gap-4 text-xs font-semibold text-[#5F7067] dark:text-[#7C9487]">
          <span>Ikuti Kanal Resmi:</span>
          <a
            href={handles.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-pink-500 transition-colors"
          >
            <InstagramIcon size={12} className="text-pink-500" />
            <span>{handles.instagram_handle || "@unforeseen.studioo"}</span>
          </a>
          <a
            href={handles.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-cyan-400 transition-colors"
          >
            <TikTokIcon size={12} className="text-cyan-400" />
            <span>{handles.tiktok_handle || "@unforeseen.studio"}</span>
          </a>
          <a
            href={handles.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-red-500 transition-colors"
          >
            <YouTubeIcon size={12} className="text-red-500" />
            <span>{handles.youtube_handle || "@unforeseenstudio"}</span>
          </a>
        </div>
      </div>

      {/* 2-Column Swipeable Container (Kolom Berdesain Frosted Blur & Gradient) */}
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 px-1 scrollbar-none"
        >
          {filteredPosts.map((post, idx) => {
            const meta = getPlatformMeta(post.platform);
            return (
              <div
                key={post.id || idx}
                data-testid={`social-post-card-${idx}`}
                onClick={() => setSelectedPost(post)}
                className="column-card-design w-[88%] sm:w-[calc(50%-12px)] shrink-0 snap-start group relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 text-left shadow-sm hover:shadow-2xl hover:border-[#1D4A2F]/40 dark:hover:border-[#F5B301]/40 transition-all duration-300 cursor-pointer select-none"
              >
                {/* Top gradient hairline */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#123320] via-[#1D4A2F] to-[#2B6846]" />

                {/* Media Thumbnail Container (Aspect 16/10 berukuran setara) */}
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/40 border border-[#1D4A2F]/10 dark:border-[#F5B301]/20 mb-4 sm:mb-5">
                  <img
                    src={post.thumbnail || post.media_url || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"}
                    alt={post.caption || "Postingan Agency"}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Play Overlay if video */}
                  {(post.media_type === "VIDEO" || post.platform === "tiktok" || post.platform === "youtube") && (
                    <div className="absolute inset-0 grid place-items-center bg-black/30 backdrop-blur-[1px]">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#F5B301] to-[#E5A100] text-[#1D4A2F] shadow-xl group-hover:scale-110 transition-transform">
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      </span>
                    </div>
                  )}

                  {/* Platform badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] font-mono-alt font-bold uppercase tracking-wider text-white border border-white/10 shadow-sm">
                      {meta.icon}
                      <span>{meta.label}</span>
                    </span>
                  </div>

                  {/* Timestamp badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] text-white/90">
                      <Clock size={10} />
                      <span>{formatTimeAgo(post.timestamp)}</span>
                    </span>
                  </div>
                </div>

                {/* Bottom Row: Caption & Action */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#1A221E] dark:text-[#F4F6F4] line-clamp-1 group-hover:text-[#1D4A2F] dark:group-hover:text-[#F5B301] transition-colors">
                      {post.caption || "Postingan Desain Terbaru"}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-[#5F7067] dark:text-[#A8BCB0] mt-1">
                      {post.likes > 0 && (
                        <span className="flex items-center gap-1">
                          <Heart size={12} className="text-red-500 fill-red-500/20" />
                          <span>{post.likes}</span>
                        </span>
                      )}
                      {post.views > 0 && (
                        <span className="flex items-center gap-1">
                          <Eye size={12} />
                          <span>{post.views}</span>
                        </span>
                      )}
                      <span className="truncate">Klik untuk memutar / melihat</span>
                    </div>
                  </div>

                  {/* Arrow circle button with glassmorphic style */}
                  <div className="shrink-0">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white group-hover:bg-[#F5B301] group-hover:text-[#07120B] group-hover:border-[#F5B301] transition-all duration-300 shadow-xs">
                      <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Swipe visual scroll indicator bar */}
        <div className="mt-4 flex items-center justify-between px-2 text-[11px] text-[#5F7067] dark:text-[#7C9487]">
          <span>Total {filteredPosts.length} Postingan Feed</span>
          <div className="h-1.5 w-32 rounded-full bg-[#1D4A2F]/10 dark:bg-[#F5B301]/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#123320] to-[#1D4A2F] dark:from-[#F5B301] dark:to-[#E5A100] transition-all duration-200 rounded-full"
              style={{ width: `${Math.max(15, scrollProgress * 100)}%` }}
            />
          </div>
          <span>Swipe ↔</span>
        </div>
      </div>

      {/* Modal Detail for Social Post */}
      <AnimatePresence>
        {selectedPost && (
          <SocialPostModal
            post={selectedPost}
            onClose={() => setSelectedPost(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
