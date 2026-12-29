import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import Lenis from "lenis";

export const API =
  typeof import.meta !== "undefined" && import.meta.env?.VITE_BACKEND_URL
    ? `${import.meta.env.VITE_BACKEND_URL}/api`
    : "/api";

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [data, setData] = useState(null);
  const [theme] = useState("light");
  const lenisRef = useRef(null);

  const refresh = async () => {
    try {
      const res = await axios.get(`${API}/content?_t=${Date.now()}`);
      setData(res.data);
      return res.data;
    } catch (e) {
      console.error("Failed to load site content:", e);
    }
  };

  const syncSocialFeed = async () => {
    try {
      const res = await axios.post(`${API}/social-feed/sync`);
      await refresh();
      return res.data;
    } catch (e) {
      console.error("Failed to sync social feed:", e);
      throw e;
    }
  };

  // Light theme permanently enabled across all pages
  const setTheme = () => {};
  const toggleTheme = () => {};

  useEffect(() => {
    refresh().catch((e) => console.error(e));
  }, []);

  useEffect(() => {
    const logoUrl = data?.navbar?.logo_image || data?.agency?.logo_image || data?.content?.logo_image;
    if (logoUrl) {
      const iconUrl = mediaUrl(logoUrl);
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = iconUrl;
    }
  }, [data?.navbar?.logo_image, data?.agency?.logo_image, data?.content?.logo_image]);

  useEffect(() => {
    document.documentElement.classList.add("light");
    document.documentElement.classList.remove("dark");
    localStorage.setItem("ALIF-theme", "light");
  }, []);

  useEffect(() => {
    // Highly optimized smooth scroll configuration for desktop & touch devices
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false, // Let mobile touch use native high-refresh momentum for buttery smoothness
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
    });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el && lenisRef.current) lenisRef.current.scrollTo(el, { offset: -90 });
  };

  const waLink = (custom) => {
    const num = (data?.content?.whatsapp || "6281234567890").replace(/\D/g, "");
    const msg = custom || data?.content?.whatsapp_message || "Halo UnForeSeen Studio!";
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  };

  const agencyWaLink = (custom) => {
    const num = (data?.agency?.contact_whatsapp || data?.content?.whatsapp || "6283188412473").replace(/\D/g, "");
    const msg =
      custom ||
      `Halo (${data?.agency?.name || "Unforeseen Studio"}), saya tertarik untuk mendiskusikan kerja sama proyek desain dan kampanye visual!`;
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  };

  const mediaUrl = (u) => {
    if (!u || typeof u !== "string" || !u.trim()) return null;
    if (u.startsWith("/api/")) {
      const backend = (typeof import.meta !== "undefined" && import.meta.env?.VITE_BACKEND_URL) || "";
      return `${backend}${u}`;
    }
    return u;
  };

  const updateData = (newData) => {
    setData((prev) => (prev ? { ...prev, ...newData } : prev));
  };

  return (
    <SiteContext.Provider
      value={{
        data,
        refresh,
        updateData,
        syncSocialFeed,
        theme,
        setTheme,
        toggleTheme,
        scrollTo,
        waLink,
        agencyWaLink,
        mediaUrl,
        agency: data?.agency || {},
        socialPosts: data?.socialPosts || [],
        reduceMotion: data?.navbar?.reduce_motion ?? false,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}
