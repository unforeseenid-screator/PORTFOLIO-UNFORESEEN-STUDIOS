import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Heart, MessageCircle, Eye, Share2, Play } from "lucide-react";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "./SocialIcons";
import { toast } from "sonner";

export default function SocialPostModal({ post, onClose }) {
  if (!post) return null;

  const handleCopyLink = () => {
    if (post.url) {
      navigator.clipboard?.writeText(post.url);
      toast.success("Tautan postingan disalin ke clipboard!");
    }
  };

  const getPlatformIcon = () => {
    if (post.platform === "instagram") return <InstagramIcon size={18} className="text-pink-500" />;
    if (post.platform === "tiktok") return <TikTokIcon size={18} className="text-[#00F2FE] dark:text-[#FE2C55]" />;
    return <YouTubeIcon size={18} className="text-red-500" />;
  };

  const getPlatformLabel = () => {
    if (post.platform === "instagram") return "Instagram Post";
    if (post.platform === "tiktok") return "TikTok Video";
    return "YouTube Video";
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0C1B13]/90 backdrop-blur-3xl shadow-[0_16px_50px_rgba(0,0,0,0.7)] z-10 text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 border border-white/10">
                {getPlatformIcon()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F5B301]">
                    {getPlatformLabel()}
                  </span>
                  <span className="text-[11px] text-[#7C9487]">
                    {post.isAutoSynced ? "• Auto-Synced" : ""}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">{post.author || "Unforeseen Studio"}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Media Player / Preview */}
          <div className="relative bg-black">
            {post.platform === "youtube" && post.embedUrl ? (
              <div className="aspect-video w-full">
                <iframe
                  src={`${post.embedUrl}?autoplay=1&rel=0`}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : post.platform === "tiktok" && post.videoPreview ? (
              <div className="relative max-h-[460px] flex justify-center bg-black py-2">
                <video
                  src={post.videoPreview}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[440px] rounded-xl object-contain shadow-md"
                />
              </div>
            ) : (
              <div className="relative max-h-[460px] flex justify-center bg-[#0A100C]">
                <img
                  src={post.mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"}
                  alt={post.title}
                  className="max-h-[460px] w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* Post Content Details */}
          <div className="p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold leading-snug text-white">{post.title}</h3>
              <p className="mt-2 text-sm text-[#A8BCB0] leading-relaxed whitespace-pre-line">
                {post.caption}
              </p>
            </div>

            {/* Engagement Metrics */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs font-medium text-[#7C9487]">
              <div className="flex items-center gap-4">
                {post.views && (
                  <span className="flex items-center gap-1.5">
                    <Eye size={14} className="text-[#F5B301]" />
                    <span>{post.views} views</span>
                  </span>
                )}
                {post.likes && (
                  <span className="flex items-center gap-1.5">
                    <Heart size={14} className="text-red-400 fill-red-400" />
                    <span>{post.likes} likes</span>
                  </span>
                )}
                {post.comments && (
                  <span className="flex items-center gap-1.5">
                    <MessageCircle size={14} className="text-cyan-400" />
                    <span>{post.comments} komentar</span>
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Salin Tautan"
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#F5B301] transition-colors cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>Salin Link</span>
                </button>
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-[#F5B301] hover:bg-[#E0A200] px-4 py-1.5 text-xs font-bold text-[#07120B] shadow-[0_2px_12px_rgba(245,179,1,0.25)] transition-transform hover:scale-105 cursor-pointer"
                  >
                    <span>Buka Aplikasi</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
