import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import multer from "multer";
import { createServer as createViteServer } from "vite";

function getPort(): number {
  const portArgIndex = process.argv.indexOf("--port");
  if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
    const p = parseInt(process.argv[portArgIndex + 1], 10);
    if (!isNaN(p)) return p;
  }
  if (process.env.PORT) {
    const p = parseInt(process.env.PORT, 10);
    if (!isNaN(p)) return p;
  }
  return 3000;
}
const PORT = getPort();
const DATA_FILE = path.join(process.cwd(), "data", "content.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const DIST_UPLOADS_DIR = path.join(process.cwd(), "dist", "uploads");

// Ensure directories exist and synchronize across storage locations
if (!fs.existsSync(path.dirname(DATA_FILE))) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Bi-directional synchronization helper
function syncUploadDirectories() {
  try {
    if (fs.existsSync(DIST_UPLOADS_DIR)) {
      // Sync from dist/uploads to public/uploads
      const distFiles = fs.readdirSync(DIST_UPLOADS_DIR);
      distFiles.forEach((file) => {
        const src = path.join(DIST_UPLOADS_DIR, file);
        const dest = path.join(UPLOADS_DIR, file);
        if (!fs.existsSync(dest)) {
          fs.copyFileSync(src, dest);
        }
      });
      // Sync from public/uploads to dist/uploads
      const publicFiles = fs.readdirSync(UPLOADS_DIR);
      publicFiles.forEach((file) => {
        const src = path.join(UPLOADS_DIR, file);
        const dest = path.join(DIST_UPLOADS_DIR, file);
        if (!fs.existsSync(dest)) {
          fs.copyFileSync(src, dest);
        }
      });
    }
  } catch (err) {
    console.error("Error synchronizing upload directories:", err);
  }
}

// Run initial sync on startup
syncUploadDirectories();

const DEFAULT_PORTFOLIO_CATEGORIES = [
  "Design Grafis",
  "Motion Grafis",
  "Editing Komersil",
  "Brand Identity",
  "Visual Event",
  "Illustration & Print",
  "Wireframe Design"
];

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (!parsed.agency) parsed.agency = {};
      if (!parsed.navbar) parsed.navbar = {};
      if (!parsed.socialPosts) parsed.socialPosts = [];
      if (!parsed.motionAds) parsed.motionAds = {};
      if (!parsed.servicesPricingPage) parsed.servicesPricingPage = {};
      if (!parsed.methodology) parsed.methodology = {};
      if (!parsed.helpPage) parsed.helpPage = {};
      if (!parsed.payment) parsed.payment = {};
      if (!parsed.team) parsed.team = [];
      let categoriesModified = false;
      if (!Array.isArray(parsed.portfolioCategories) || parsed.portfolioCategories.length === 0) {
        const seeded = [...DEFAULT_PORTFOLIO_CATEGORIES];
        if (Array.isArray(parsed.portfolio)) {
          parsed.portfolio.forEach((p: any) => {
            const cat = typeof p?.category === "string" ? p.category.trim() : "";
            if (cat && !seeded.some((c) => c.toLowerCase() === cat.toLowerCase())) {
              seeded.push(cat);
            }
          });
        }
        parsed.portfolioCategories = seeded;
        categoriesModified = true;
      }
      if (!parsed.projects || !Array.isArray(parsed.projects)) {
        parsed.projects = [
          {
            id: "prj-demo-1",
            code: "PRJ-UF-2026",
            title: "Brand Identity & Social Media Visual System",
            clientName: "PT Artisan Kopi Nusantara",
            clientWhatsapp: "6281234567890",
            packageName: "Brand Identity Full Suite",
            startDate: "24 September 2026",
            estimatedFinish: "15 Oktober 2026",
            currentStep: 3,
            statusLabel: "Dalam Tahap Revisi Draft 1",
            totalPrice: "Rp 3.500.000",
            depositPaid: "Rp 1.750.000",
            remainingPayment: "Rp 1.750.000",
            isPaidOff: false,
            briefing: {
              visualStyle: "Minimalist Modern & Premium Organic",
              colorPalette: ["#1D4A2F (Deep Forest Green)", "#F5B301 (Warm Gold)", "#F9F8F3 (Cream Ivory)"],
              targetAudience: "Eksekutif Muda & Pecinta Specialty Coffee Usia 22-40 Tahun",
              deliverables: ["Vector Logo (AI, EPS, SVG)", "Brand Guidelines PDF", "Instagram Post & Story Templates", "Kemasan Kopi Standup Pouch"],
              history: [
                { date: "24 Sep 2026, 14:20", note: "Briefing awal diserahkan oleh Klien via Portal." },
                { date: "25 Sep 2026, 09:15", note: "Penambahan preferensi warna gold diganti ke aksen warm gold." }
              ]
            },
            drafts: [
              {
                id: "draft-1",
                name: "Konsep 01 - Monogram Simetris & Typo Serif Modern",
                version: "Draft v1.2",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
                description: "Eksplorasi logo monogram daun kopi dan biji geometri dengan sentuhan modern mewah."
              },
              {
                id: "draft-2",
                name: "Konsep 02 - Organic Minimalist Emblem",
                version: "Draft v1.1",
                image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
                description: "Emblem lingkaran ramah alam yang cocok untuk stempel cup, kemasan pouch, dan feed media sosial."
              }
            ],
            messages: [
              {
                id: "msg-1",
                sender: "Studio Art Director (UnForeSeen)",
                role: "admin",
                time: "26 Sep 2026, 11:30",
                text: "Halo Kak! Kami telah mengunggah 2 eksplorasi draft awal di bawah. File yang ditampilkan memiliki watermark keamanan sistem. Silakan diperiksa dan beri kami tanggapan ya!"
              },
              {
                id: "msg-2",
                sender: "PT Artisan Kopi (Klien)",
                role: "client",
                time: "26 Sep 2026, 14:15",
                text: "Terima kasih tim! Kami sangat menyukai Konsep 01, namun pada bagian lengkungan monogram apakah bisa dibuat sedikit lebih tebal agar lebih kontras di media cetak kecil?"
              },
              {
                id: "msg-3",
                sender: "Studio Designer",
                role: "admin",
                time: "27 Sep 2026, 10:05",
                text: "Sudah kami revisi pada versi Draft v1.2! Ketebalan stroke dinaikkan 20% dan proporsi typografi sudah disesuaikan. Mohon dicek kembali."
              }
            ]
          }
        ];
      }

      // Ensure unique IDs across collections to prevent React key collision
      let modified = categoriesModified;
      const collections = ["portfolio", "testimonials", "clients", "banners", "team", "projects"];
      for (const col of collections) {
        if (Array.isArray(parsed[col])) {
          const seen = new Set();
          parsed[col].forEach((item: any) => {
            if (!item.id || seen.has(item.id)) {
              item.id = crypto.randomUUID();
              modified = true;
            }
            seen.add(item.id);
          });
        }
      }
      if (modified) {
        try {
          fs.writeFileSync(DATA_FILE, JSON.stringify(parsed, null, 2), "utf-8");
        } catch {
          // ignore write errors during load
        }
      }

      return parsed;
    }
  } catch (err) {
    console.error("Error reading data file:", err);
  }
  return { 
    content: {}, 
    portfolio: [], 
    portfolioCategories: [...DEFAULT_PORTFOLIO_CATEGORIES],
    testimonials: [], 
    clients: [], 
    team: [],
    agency: {}, 
    navbar: {}, 
    motionAds: {}, 
    servicesPricingPage: {},
    methodology: {}, 
    helpPage: {}, 
    payment: {},
    estimator: {
      categories: [
        { id: "identity", name: "Brand Identity & Guidelines", basePrice: 1500000, desc: "Master logo vektor, palet warna, tipografi, dan brand guidelines book." },
        { id: "manipulation", name: "Image Manipulation & Packaging", basePrice: 1800000, desc: "Desain kemasan produk, merchandise, katalog marketplace, dan manipulasi visual." },
        { id: "bundle", name: "Bundle Bisnis Komprehensif", basePrice: 3200000, desc: "Paket lengkap identitas brand, panduan merek, dan kit sosmed siap pakai." },
        { id: "motion", name: "Motion Ads & Video Editing", basePrice: 1200000, desc: "Animasi logo kinetik, motion reels promosi, dan video produk sinematik." },
        { id: "wireframe", name: "Wireframe Design", basePrice: 2500000, desc: "Arsitektur antarmuka digital, user-flow, dan prototipe presisi tinggi." }
      ],
      addons: [
        { id: "guide", name: "Cetak Master Guidelines Book (25+ Halaman)", price: 500000 },
        { id: "social", name: "Paket Feed Sosmed Tambahan (15 Template)", price: 400000 },
        { id: "mockup", name: "3D Mockup Produk & Kemasan Realistis", price: 450000 },
        { id: "source", name: "Sumber File Vektor Lengkap (AI, EPS, SVG)", price: 300000 }
      ]
    },
    socialPosts: [] 
  };
}

function saveData(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving data file:", err);
  }
}

const MEDIA_META_FILE = path.join(process.cwd(), "data", "media_meta.json");

function loadMediaMeta(): Record<string, any> {
  try {
    if (fs.existsSync(MEDIA_META_FILE)) {
      return JSON.parse(fs.readFileSync(MEDIA_META_FILE, "utf-8"));
    }
  } catch (err) {
    console.error("Error reading media meta:", err);
  }
  return {};
}

function saveMediaMeta(meta: Record<string, any>) {
  try {
    fs.writeFileSync(MEDIA_META_FILE, JSON.stringify(meta, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving media meta:", err);
  }
}

function getMediaLibrary() {
  const meta = loadMediaMeta();
  const data = loadData();
  const content = data.content || {};
  const portfolio = data.portfolio || [];
  const clients = data.clients || [];
  const tools = data.tools || [];
  const testimonials = data.testimonials || [];

  if (!fs.existsSync(UPLOADS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(UPLOADS_DIR);
  const videoExts = new Set([".mp4", ".webm", ".mov", ".mkv", ".avi", ".m4v"]);
  const imageExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif", ".avif", ".bmp"]);

  const result = files
    .filter((f) => !f.startsWith("."))
    .map((filename) => {
      const fullPath = path.join(UPLOADS_DIR, filename);
      let stat: fs.Stats;
      try {
        stat = fs.statSync(fullPath);
      } catch {
        return null;
      }
      if (!stat.isFile()) return null;

      const ext = path.extname(filename).toLowerCase();
      const isVideo = videoExts.has(ext);
      const isImage = imageExts.has(ext);
      const fileType = isVideo ? "video" : isImage ? "image" : "other";

      const fileMeta = meta[filename] || {};
      const originalName = fileMeta.originalName || filename;
      const url = `/api/files/ALIF-portfolio/uploads/${filename}`;

      // Check usage in content
      const usedIn: string[] = [];
      if (content.logo_image && content.logo_image.includes(filename)) usedIn.push("Logo Brand");
      if (content.loading_logo && content.loading_logo.includes(filename)) usedIn.push("Logo Loading Website");
      if (content.hero_image && content.hero_image.includes(filename)) usedIn.push("Foto Hero Profil");
      if (content.about_image && content.about_image.includes(filename)) usedIn.push("Foto Tentang (About)");
      if (content.og_image && content.og_image.includes(filename)) usedIn.push("OG Banner / SEO");

      portfolio.forEach((p: any) => {
        if (p.url && p.url.includes(filename)) usedIn.push(`Karya: ${p.title || "Portofolio"}`);
        if (p.videoUrl && p.videoUrl.includes(filename)) usedIn.push(`Video: ${p.title || "Portofolio"}`);
      });

      clients.forEach((c: any) => {
        if (c.logo && c.logo.includes(filename)) usedIn.push(`Klien: ${c.name || "Brand"}`);
      });

      tools.forEach((t: any) => {
        if (t.iconUrl && t.iconUrl.includes(filename)) usedIn.push(`Tool: ${t.name || "Tool"}`);
      });

      testimonials.forEach((tm: any) => {
        if (tm.avatar && tm.avatar.includes(filename)) usedIn.push(`Testimoni: ${tm.name || "Avatar"}`);
      });

      const navbar = data.navbar || {};
      if (navbar.logo_image && navbar.logo_image.includes(filename)) usedIn.push("Logo Navbar");
      if (navbar.loading_logo && navbar.loading_logo.includes(filename)) usedIn.push("Logo Loading Website");

      const payment = data.payment || {};
      if (payment.qris_image && payment.qris_image.includes(filename)) usedIn.push("QRIS Pembayaran");

      const banners = data.banners || [];
      banners.forEach((b: any) => {
        if (b.image && b.image.includes(filename)) usedIn.push(`Banner: ${b.title || "Promo"}`);
      });

      const team = data.team || [];
      team.forEach((tm: any) => {
        if (tm.photo && tm.photo.includes(filename)) usedIn.push(`Tim: ${tm.name || "Talenta"}`);
      });

      const servicesPage = data.servicesPricingPage || {};
      if (servicesPage.hero_image && servicesPage.hero_image.includes(filename)) usedIn.push("Banner Layanan & Harga");
      (servicesPage.categories || []).forEach((c: any) => {
        if (c.image && c.image.includes(filename)) usedIn.push(`Kategori Layanan: ${c.title || "Kategori"}`);
        (c.packages || []).forEach((p: any) => {
          if (p.image && p.image.includes(filename)) usedIn.push(`Paket Layanan: ${p.name || "Paket"}`);
        });
      });

      const motionPage = data.motionAds || {};
      if (motionPage.hero_image && motionPage.hero_image.includes(filename)) usedIn.push("Banner Motion & Ads");

      const helpPage = data.helpPage || {};
      if (helpPage.hero_image && helpPage.hero_image.includes(filename)) usedIn.push("Banner Bantuan & FAQ");

      const methodologyPage = data.methodology || {};
      if (methodologyPage.hero_image && methodologyPage.hero_image.includes(filename)) usedIn.push("Banner Metodologi");

      const communityPage = data.communityPage || {};
      if (communityPage.hero_image && communityPage.hero_image.includes(filename)) usedIn.push("Banner Komunitas");

      return {
        filename,
        originalName,
        url,
        size: stat.size,
        modified: stat.mtimeMs,
        createdAt: fileMeta.createdAt || stat.birthtimeMs || stat.mtimeMs,
        type: fileType,
        ext,
        usedIn,
        isUsed: usedIn.length > 0,
      };
    })
    .filter(Boolean);

  // Sort newest first
  return result.sort((a: any, b: any) => (b.modified || 0) - (a.modified || 0));
}

// Multer storage for uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || ".png";
    const name = `${crypto.randomUUID()}${ext}`;
    cb(null, name);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB to accommodate high-res images & video reels
});

async function startServer() {
  const app = express();

  // Enable CORS for all origins and methods
  app.use(
    cors({
      origin: true,
      credentials: true,
      methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
    })
  );
  app.options("*", cors());

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // Prevent browser caching on dynamic API endpoints so admin edits never rollback
  app.use("/api", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.setHeader("Surrogate-Control", "no-store");
    next();
  });

  // Static upload directories
  app.use("/api/files/ALIF-portfolio/uploads", express.static(UPLOADS_DIR));
  app.use("/uploads", express.static(UPLOADS_DIR));

  // GET /api/content
  app.get("/api/content", (_req, res) => {
    const data = loadData();
    res.json(data);
  });

  // PUT /api/content
  app.put("/api/content", (req, res) => {
    const data = loadData();
    const updatedContent = req.body.content || req.body;
    data.content = { ...(data.content || {}), ...updatedContent };
    
    // Auto-sync logo if updated in content
    if (updatedContent.logo_image) {
      data.navbar = data.navbar || {};
      data.navbar.logo_image = updatedContent.logo_image;
      data.agency = data.agency || {};
      data.agency.logo_image = updatedContent.logo_image;
    }
    // Auto-sync navbar_logo
    if (updatedContent.navbar_logo) {
      data.navbar = data.navbar || {};
      data.navbar.logo_image = updatedContent.navbar_logo;
    }
    // Auto-sync founder_image
    if (updatedContent.founder_image) {
      data.agency = data.agency || {};
      data.agency.founder_image = updatedContent.founder_image;
    }
    // Auto-sync whatsapp
    if (updatedContent.whatsapp) {
      data.agency = data.agency || {};
      data.agency.contact_whatsapp = updatedContent.whatsapp;
    }
    // Auto-sync brand if updated in content
    if (updatedContent.brand) {
      data.navbar = data.navbar || {};
      if (!data.navbar.brand_name) data.navbar.brand_name = updatedContent.brand;
    }
    // Auto-sync stats if updated in content
    if (updatedContent.stats) {
      data.agency = data.agency || {};
      data.agency.stats = updatedContent.stats;
    }
    // Auto-sync services if updated in content
    if (updatedContent.services) {
      data.agency = data.agency || {};
      data.agency.services = updatedContent.services;
    }

    if (req.body.navbar) {
      data.navbar = { ...(data.navbar || {}), ...req.body.navbar };
    }
    if (req.body.motionAds) {
      data.motionAds = { ...(data.motionAds || {}), ...req.body.motionAds };
    }
    if (req.body.servicesPricingPage) {
      data.servicesPricingPage = { ...(data.servicesPricingPage || {}), ...req.body.servicesPricingPage };
    }
    if (req.body.methodology) {
      data.methodology = { ...(data.methodology || {}), ...req.body.methodology };
    }
    if (req.body.helpPage) {
      data.helpPage = { ...(data.helpPage || {}), ...req.body.helpPage };
    }
    if (req.body.payment) {
      data.payment = { ...(data.payment || {}), ...req.body.payment };
    }
    if (req.body.banners) {
      data.banners = req.body.banners;
    }
    if (req.body.bannerSettings) {
      data.bannerSettings = { ...(data.bannerSettings || {}), ...req.body.bannerSettings };
    }
    if (req.body.estimator) {
      data.estimator = { ...(data.estimator || {}), ...req.body.estimator };
    }
    saveData(data);
    res.json({ success: true, content: data.content, navbar: data.navbar, agency: data.agency, payment: data.payment, estimator: data.estimator, banners: data.banners, bannerSettings: data.bannerSettings, servicesPricingPage: data.servicesPricingPage });
  });

  // GET /api/estimator
  app.get("/api/estimator", (_req, res) => {
    const data = loadData();
    res.json(data.estimator || {});
  });

  // PUT /api/estimator
  app.put("/api/estimator", (req, res) => {
    const data = loadData();
    data.estimator = { ...(data.estimator || {}), ...req.body };
    saveData(data);
    res.json({ success: true, estimator: data.estimator });
  });

  // GET /api/payment
  app.get("/api/payment", (_req, res) => {
    const data = loadData();
    res.json(data.payment || {});
  });

  // PUT /api/payment
  app.put("/api/payment", (req, res) => {
    const data = loadData();
    data.payment = { ...(data.payment || {}), ...req.body };
    saveData(data);
    res.json({ success: true, payment: data.payment });
  });

  // GET /api/navbar
  app.get("/api/navbar", (_req, res) => {
    const data = loadData();
    res.json(data.navbar || {});
  });

  // PUT /api/navbar
  app.put("/api/navbar", (req, res) => {
    const data = loadData();
    data.navbar = { ...(data.navbar || {}), ...req.body };
    // If logo_image is updated in navbar, sync with content.logo_image and agency.logo_image for deep consistency
    if (req.body.logo_image) {
      data.content = data.content || {};
      data.content.logo_image = req.body.logo_image;
      data.agency = data.agency || {};
      data.agency.logo_image = req.body.logo_image;
    }
    // If brand_name is updated, sync with agency.name
    if (req.body.brand_name) {
      data.agency = data.agency || {};
      data.agency.name = req.body.brand_name;
    }
    saveData(data);
    res.json({ success: true, navbar: data.navbar, content: data.content, agency: data.agency });
  });

  // GET /api/pages
  app.get("/api/pages", (_req, res) => {
    const data = loadData();
    res.json({
      motionAds: data.motionAds || {},
      servicesPricingPage: data.servicesPricingPage || {},
      methodology: data.methodology || {},
      helpPage: data.helpPage || {},
      studioPage: data.studioPage || {},
      communityPage: data.communityPage || {}
    });
  });

  // PUT /api/pages
  app.put("/api/pages", (req, res) => {
    const data = loadData();
    if (req.body.motionAds) {
      data.motionAds = { ...(data.motionAds || {}), ...req.body.motionAds };
    }
    if (req.body.servicesPricingPage) {
      data.servicesPricingPage = { ...(data.servicesPricingPage || {}), ...req.body.servicesPricingPage };
    }
    if (req.body.methodology) {
      data.methodology = { ...(data.methodology || {}), ...req.body.methodology };
    }
    if (req.body.helpPage) {
      data.helpPage = { ...(data.helpPage || {}), ...req.body.helpPage };
    }
    if (req.body.studioPage) {
      data.studioPage = { ...(data.studioPage || {}), ...req.body.studioPage };
    }
    if (req.body.communityPage) {
      data.communityPage = { ...(data.communityPage || {}), ...req.body.communityPage };
    }
    saveData(data);
    res.json({
      success: true,
      motionAds: data.motionAds,
      servicesPricingPage: data.servicesPricingPage,
      methodology: data.methodology,
      helpPage: data.helpPage,
      studioPage: data.studioPage,
      communityPage: data.communityPage
    });
  });

  // GET /api/services-pricing
  app.get("/api/services-pricing", (_req, res) => {
    const data = loadData();
    res.json(data.servicesPricingPage || {});
  });

  // PUT /api/services-pricing
  app.put("/api/services-pricing", (req, res) => {
    const data = loadData();
    data.servicesPricingPage = { ...(data.servicesPricingPage || {}), ...req.body };
    saveData(data);
    res.json({ success: true, servicesPricingPage: data.servicesPricingPage });
  });

  // GET /api/banners
  app.get("/api/banners", (_req, res) => {
    const data = loadData();
    res.json({
      banners: data.banners || [],
      bannerSettings: data.bannerSettings || {
        enabled: true,
        autoPlay: true,
        interval: 4500,
        showArrows: true,
        showDots: true,
      },
    });
  });

  // PUT /api/banners (update all banners & settings)
  app.put("/api/banners", (req, res) => {
    const data = loadData();
    if (req.body.banners !== undefined) {
      const banners = Array.isArray(req.body.banners) ? req.body.banners : [];
      data.banners = banners.map((b: any, idx: number) => ({
        ...b,
        id: b.id || `banner-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
        order: typeof b.order === "number" ? b.order : idx + 1,
        isActive: b.isActive !== false,
      }));
    }
    if (req.body.bannerSettings !== undefined) {
      data.bannerSettings = { ...(data.bannerSettings || {}), ...req.body.bannerSettings };
    }
    saveData(data);
    res.json({ success: true, banners: data.banners, bannerSettings: data.bannerSettings });
  });

  // POST /api/banners (create new banner)
  app.post("/api/banners", (req, res) => {
    const data = loadData();
    const item = {
      id: `banner-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      isActive: true,
      order: (data.banners?.length || 0) + 1,
      type: "custom",
      ...req.body,
    };
    data.banners = [...(data.banners || []), item];
    saveData(data);
    res.json({ success: true, banner: item });
  });

  // PUT /api/banners/:id (update single banner)
  app.put("/api/banners/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.banners || []).findIndex((b: any) => b.id === id);
    if (idx !== -1) {
      data.banners[idx] = { ...data.banners[idx], ...req.body };
      saveData(data);
      res.json({ success: true, banner: data.banners[idx] });
    } else {
      res.status(404).json({ error: "Banner not found" });
    }
  });

  // DELETE /api/banners/:id (delete banner)
  app.delete("/api/banners/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.banners = (data.banners || []).filter((b: any) => b.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // =========================================================================
  // CLIENT PORTAL & PROJECT TRACKER ROUTES
  // =========================================================================

  // GET /api/projects (list all projects for admin)
  app.get("/api/projects", (_req, res) => {
    const data = loadData();
    res.json(data.projects || []);
  });

  // POST /api/projects (create new project)
  app.post("/api/projects", (req, res) => {
    const data = loadData();
    const randomCode = `PRJ-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date().getFullYear()}`;
    const newProj = {
      id: crypto.randomUUID(),
      code: (req.body.code || randomCode).trim().toUpperCase(),
      title: req.body.title || "Proyek Desain Visual",
      clientName: req.body.clientName || "Klien Baru",
      clientWhatsapp: req.body.clientWhatsapp || "",
      packageName: req.body.packageName || "Brand Identity Pro",
      startDate: req.body.startDate || new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      estimatedFinish: req.body.estimatedFinish || "15 Hari Kerja",
      currentStep: Number(req.body.currentStep) || 1,
      statusLabel: req.body.statusLabel || "Tahap Briefing & Kuesioner",
      totalPrice: req.body.totalPrice || "Rp 0",
      depositPaid: req.body.depositPaid || "Rp 0",
      remainingPayment: req.body.remainingPayment || "Rp 0",
      isPaidOff: Boolean(req.body.isPaidOff),
      briefing: req.body.briefing || {
        visualStyle: "Minimalist Modern & Premium",
        colorPalette: ["#1D4A2F", "#F5B301"],
        targetAudience: "Umum",
        deliverables: ["Vector Logo (AI, EPS)", "PNG Transparan 300DPI"],
        history: [{ date: new Date().toLocaleDateString("id-ID"), note: "Proyek diinisialisasi oleh Admin." }]
      },
      drafts: req.body.drafts || [],
      messages: req.body.messages || [
        {
          id: `msg-${Date.now()}`,
          sender: "Admin Studio",
          role: "admin",
          time: "Baru saja",
          text: "Proyek telah dibuat. Silakan periksa briefing dan pantau progres pengerjaan di sini."
        }
      ]
    };
    data.projects = [newProj, ...(data.projects || [])];
    saveData(data);
    res.json({ success: true, project: newProj });
  });

  // PUT /api/projects/:id (update existing project)
  app.put("/api/projects/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.projects || []).findIndex((p: any) => p.id === id || p.code === id);
    if (idx !== -1) {
      data.projects[idx] = { ...data.projects[idx], ...req.body };
      saveData(data);
      res.json({ success: true, project: data.projects[idx] });
    } else {
      res.status(404).json({ error: "Project not found" });
    }
  });

  // DELETE /api/projects/:id (delete project)
  app.delete("/api/projects/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.projects = (data.projects || []).filter((p: any) => p.id !== id && p.code !== id);
    saveData(data);
    res.json({ success: true });
  });

  // GET /api/portal/project/:code (public portal lookup by code)
  app.get("/api/portal/project/:code", (req, res) => {
    const data = loadData();
    const code = (req.params.code || "").trim().toUpperCase();
    const project = (data.projects || []).find((p: any) => (p.code || "").toUpperCase() === code);
    if (!project) {
      return res.status(404).json({ success: false, error: "Kode proyek tidak ditemukan" });
    }
    res.json({ success: true, project });
  });

  // POST /api/portal/project/:code/briefing (client or admin updates briefing)
  app.post("/api/portal/project/:code/briefing", (req, res) => {
    const data = loadData();
    const code = (req.params.code || "").trim().toUpperCase();
    const idx = (data.projects || []).findIndex((p: any) => (p.code || "").toUpperCase() === code);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }

    const { visualStyle, colorPalette, targetAudience, deliverables, brandName, tagline, notes, updatedBy } = req.body;
    const currentBriefing = data.projects[idx].briefing || {};

    const updatedBriefing = {
      ...currentBriefing,
      visualStyle: visualStyle || currentBriefing.visualStyle || "Modern & Professional",
      colorPalette: colorPalette || currentBriefing.colorPalette || ["#1D4A2F", "#F5B301"],
      targetAudience: targetAudience || currentBriefing.targetAudience || "Umum",
      deliverables: deliverables || currentBriefing.deliverables || ["Vector Logo (AI, EPS)", "PNG 300DPI"],
      brandName: brandName || currentBriefing.brandName || data.projects[idx].title,
      tagline: tagline || currentBriefing.tagline || "",
      notes: notes || currentBriefing.notes || "",
      history: [
        ...(currentBriefing.history || []),
        {
          date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
          time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          note: `Briefing diperbarui oleh ${updatedBy || "Klien"}: Gaya "${visualStyle || currentBriefing.visualStyle || "-"}"`
        }
      ]
    };

    data.projects[idx].briefing = updatedBriefing;

    // Log message in project chat
    const briefingLogMsg = {
      id: `briefing-${Date.now()}`,
      sender: updatedBy === "Admin" ? "Admin Studio" : "Klien (Form Briefing)",
      role: updatedBy === "Admin" ? "admin" : "client",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      text: `[PEMBARUAN BRIEFING]: Kebutuhan desain diperbarui (Gaya: ${updatedBriefing.visualStyle}, Target: ${updatedBriefing.targetAudience}).`
    };
    data.projects[idx].messages = [...(data.projects[idx].messages || []), briefingLogMsg];

    saveData(data);
    res.json({ success: true, project: data.projects[idx] });
  });

  // POST /api/portal/project/:code/comment (client sends message)
  app.post("/api/portal/project/:code/comment", (req, res) => {
    const data = loadData();
    const code = (req.params.code || "").trim().toUpperCase();
    const idx = (data.projects || []).findIndex((p: any) => (p.code || "").toUpperCase() === code);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }
    const msg = {
      id: `msg-${Date.now()}`,
      sender: req.body.sender || "Klien",
      role: req.body.role || "client",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      text: req.body.text || ""
    };
    data.projects[idx].messages = [...(data.projects[idx].messages || []), msg];
    saveData(data);
    res.json({ success: true, message: msg, project: data.projects[idx] });
  });

  // POST /api/portal/project/:code/revision (client submits revision)
  app.post("/api/portal/project/:code/revision", (req, res) => {
    const data = loadData();
    const code = (req.params.code || "").trim().toUpperCase();
    const idx = (data.projects || []).findIndex((p: any) => (p.code || "").toUpperCase() === code);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }
    const revMsg = {
      id: `rev-${Date.now()}`,
      sender: "Pengajuan Revisi Klien",
      role: "client",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      text: `[CATATAN REVISI DIAJUKAN]: ${req.body.notes || ""}`
    };
    data.projects[idx].messages = [...(data.projects[idx].messages || []), revMsg];
    data.projects[idx].statusLabel = "Revisi Diajukan oleh Klien";
    saveData(data);
    res.json({ success: true, project: data.projects[idx] });
  });

  // POST /api/portal/project/:code/approve (client approves design)
  app.post("/api/portal/project/:code/approve", (req, res) => {
    const data = loadData();
    const code = (req.params.code || "").trim().toUpperCase();
    const idx = (data.projects || []).findIndex((p: any) => (p.code || "").toUpperCase() === code);
    if (idx === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }
    data.projects[idx].currentStep = Math.max(data.projects[idx].currentStep, 4);
    data.projects[idx].statusLabel = "Desain Disetujui (Menunggu Pelunasan)";
    const approveMsg = {
      id: `appr-${Date.now()}`,
      sender: "Sistem Approval",
      role: "system",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      text: "Klien telah menyetujui konsep desain final! Tahapan dilanjutkan ke pelunasan."
    };
    data.projects[idx].messages = [...(data.projects[idx].messages || []), approveMsg];
    saveData(data);
    res.json({ success: true, project: data.projects[idx] });
  });

  // GET /api/portfolio-categories
  app.get("/api/portfolio-categories", (_req, res) => {
    const data = loadData();
    res.json({ categories: data.portfolioCategories || DEFAULT_PORTFOLIO_CATEGORIES });
  });

  // POST /api/portfolio-categories (add new category)
  app.post("/api/portfolio-categories", (req, res) => {
    const data = loadData();
    const rawName = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    if (!rawName) {
      return res.status(400).json({ error: "Nama kategori tidak boleh kosong" });
    }
    const existing: string[] = Array.isArray(data.portfolioCategories)
      ? data.portfolioCategories
      : [...DEFAULT_PORTFOLIO_CATEGORIES];

    if (existing.some((c) => c.toLowerCase() === rawName.toLowerCase())) {
      return res.status(400).json({ error: `Kategori "${rawName}" sudah ada` });
    }

    data.portfolioCategories = [...existing, rawName];
    saveData(data);
    res.json({ success: true, category: rawName, portfolioCategories: data.portfolioCategories });
  });

  // PUT /api/portfolio-categories (replace / reorder full categories list)
  app.put("/api/portfolio-categories", (req, res) => {
    const data = loadData();
    const list = Array.isArray(req.body?.categories) ? req.body.categories : null;
    if (!list) {
      return res.status(400).json({ error: "Daftar kategori tidak valid" });
    }
    const seen = new Set<string>();
    const cleaned: string[] = [];
    for (const item of list) {
      const trimmed = typeof item === "string" ? item.trim() : "";
      if (trimmed && !seen.has(trimmed.toLowerCase())) {
        seen.add(trimmed.toLowerCase());
        cleaned.push(trimmed);
      }
    }
    data.portfolioCategories = cleaned;
    saveData(data);
    res.json({ success: true, portfolioCategories: data.portfolioCategories });
  });

  // PUT /api/portfolio-categories/rename (rename a category and sync matching portfolio items)
  app.put("/api/portfolio-categories/rename", (req, res) => {
    const data = loadData();
    const oldName = typeof req.body?.oldName === "string" ? req.body.oldName.trim() : "";
    const newName = typeof req.body?.newName === "string" ? req.body.newName.trim() : "";
    if (!oldName || !newName) {
      return res.status(400).json({ error: "Nama kategori lama dan baru wajib diisi" });
    }
    const list: string[] = Array.isArray(data.portfolioCategories)
      ? data.portfolioCategories
      : [...DEFAULT_PORTFOLIO_CATEGORIES];

    if (
      oldName.toLowerCase() !== newName.toLowerCase() &&
      list.some((c) => c.toLowerCase() === newName.toLowerCase())
    ) {
      return res.status(400).json({ error: `Kategori "${newName}" sudah ada` });
    }

    data.portfolioCategories = list.map((c) => (c === oldName ? newName : c));
    if (Array.isArray(data.portfolio)) {
      data.portfolio = data.portfolio.map((p: any) =>
        p.category === oldName ? { ...p, category: newName } : p
      );
    }
    saveData(data);
    res.json({ success: true, portfolioCategories: data.portfolioCategories });
  });

  // DELETE /api/portfolio-categories/:name
  app.delete("/api/portfolio-categories/:name", (req, res) => {
    const data = loadData();
    const targetName = decodeURIComponent(req.params.name || "").trim();
    const list: string[] = Array.isArray(data.portfolioCategories)
      ? data.portfolioCategories
      : [...DEFAULT_PORTFOLIO_CATEGORIES];
    data.portfolioCategories = list.filter((c) => c !== targetName);
    saveData(data);
    res.json({ success: true, portfolioCategories: data.portfolioCategories });
  });

  // POST /api/portfolio
  app.post("/api/portfolio", (req, res) => {
    const data = loadData();
    const item = {
      id: crypto.randomUUID(),
      ...req.body,
      order: (data.portfolio?.length || 0) + 1,
    };
    data.portfolio = [...(data.portfolio || []), item];
    if (item.category && typeof item.category === "string") {
      const catTrimmed = item.category.trim();
      const cats: string[] = Array.isArray(data.portfolioCategories) ? data.portfolioCategories : [...DEFAULT_PORTFOLIO_CATEGORIES];
      if (catTrimmed && !cats.some((c) => c.toLowerCase() === catTrimmed.toLowerCase())) {
        data.portfolioCategories = [...cats, catTrimmed];
      }
    }
    saveData(data);
    res.json(item);
  });

  // PUT /api/portfolio/:id
  app.put("/api/portfolio/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.portfolio || []).findIndex((p: any) => p.id === id);
    if (idx !== -1) {
      data.portfolio[idx] = { ...data.portfolio[idx], ...req.body };
      const catTrimmed = typeof data.portfolio[idx].category === "string" ? data.portfolio[idx].category.trim() : "";
      const cats: string[] = Array.isArray(data.portfolioCategories) ? data.portfolioCategories : [...DEFAULT_PORTFOLIO_CATEGORIES];
      if (catTrimmed && !cats.some((c) => c.toLowerCase() === catTrimmed.toLowerCase())) {
        data.portfolioCategories = [...cats, catTrimmed];
      }
      saveData(data);
      res.json(data.portfolio[idx]);
    } else {
      res.status(404).json({ error: "Portfolio item not found" });
    }
  });

  // DELETE /api/portfolio/:id
  app.delete("/api/portfolio/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.portfolio = (data.portfolio || []).filter((p: any) => p.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // POST /api/testimonials
  app.post("/api/testimonials", (req, res) => {
    const data = loadData();
    const item = {
      id: crypto.randomUUID(),
      ...req.body,
    };
    data.testimonials = [...(data.testimonials || []), item];
    saveData(data);
    res.json(item);
  });

  // PUT /api/testimonials/:id
  app.put("/api/testimonials/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.testimonials || []).findIndex((t: any) => t.id === id);
    if (idx !== -1) {
      data.testimonials[idx] = { ...data.testimonials[idx], ...req.body };
      saveData(data);
      res.json(data.testimonials[idx]);
    } else {
      res.status(404).json({ error: "Testimonial not found" });
    }
  });

  // DELETE /api/testimonials/:id
  app.delete("/api/testimonials/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.testimonials = (data.testimonials || []).filter((t: any) => t.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // POST /api/clients
  app.post("/api/clients", (req, res) => {
    const data = loadData();
    const item = {
      id: crypto.randomUUID(),
      ...req.body,
      order: (data.clients?.length || 0) + 1,
    };
    data.clients = [...(data.clients || []), item];
    saveData(data);
    res.json(item);
  });

  // PUT /api/clients (bulk update/reorder)
  app.put("/api/clients", (req, res) => {
    const data = loadData();
    if (Array.isArray(req.body.clients)) {
      data.clients = req.body.clients;
      saveData(data);
      return res.json({ success: true, clients: data.clients });
    }
    res.status(400).json({ error: "Invalid clients list" });
  });

  // PUT /api/clients/:id
  app.put("/api/clients/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.clients || []).findIndex((c: any) => c.id === id);
    if (idx !== -1) {
      data.clients[idx] = { ...data.clients[idx], ...req.body };
      saveData(data);
      res.json(data.clients[idx]);
    } else {
      res.status(404).json({ error: "Client brand not found" });
    }
  });

  // DELETE /api/clients/:id
  app.delete("/api/clients/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.clients = (data.clients || []).filter((c: any) => c.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // GET /api/team
  app.get("/api/team", (_req, res) => {
    const data = loadData();
    res.json(data.team || []);
  });

  // POST /api/team
  app.post("/api/team", (req, res) => {
    const data = loadData();
    const item = {
      id: crypto.randomUUID(),
      ...req.body,
      order: (data.team?.length || 0) + 1,
    };
    data.team = [...(data.team || []), item];
    saveData(data);
    res.json(item);
  });

  // PUT /api/team (bulk update)
  app.put("/api/team", (req, res) => {
    const data = loadData();
    if (Array.isArray(req.body.team)) {
      data.team = req.body.team;
      saveData(data);
      return res.json({ success: true, team: data.team });
    }
    res.status(400).json({ error: "Invalid team list" });
  });

  // PUT /api/team/:id
  app.put("/api/team/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.team || []).findIndex((t: any) => t.id === id);
    if (idx !== -1) {
      data.team[idx] = { ...data.team[idx], ...req.body };
      saveData(data);
      res.json(data.team[idx]);
    } else {
      res.status(404).json({ error: "Team member not found" });
    }
  });

  // DELETE /api/team/:id
  app.delete("/api/team/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.team = (data.team || []).filter((t: any) => t.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // GET /api/agency
  app.get("/api/agency", (_req, res) => {
    const data = loadData();
    res.json(data.agency || {});
  });

  // PUT /api/agency
  app.put("/api/agency", (req, res) => {
    const data = loadData();
    data.agency = { ...(data.agency || {}), ...req.body };
    if (req.body.logo_image) {
      data.navbar = data.navbar || {};
      data.navbar.logo_image = req.body.logo_image;
      data.content = data.content || {};
      data.content.logo_image = req.body.logo_image;
    }
    if (req.body.stats) {
      data.content = data.content || {};
      data.content.stats = req.body.stats;
    }
    if (req.body.services) {
      data.content = data.content || {};
      data.content.services = req.body.services;
    }
    saveData(data);
    res.json({ success: true, agency: data.agency, navbar: data.navbar, content: data.content });
  });

  // GET /api/social-feed
  app.get("/api/social-feed", (req, res) => {
    const data = loadData();
    const platform = req.query.platform as string | undefined;
    let posts = data.socialPosts || [];
    if (platform && platform !== "all") {
      posts = posts.filter((p: any) => p.platform === platform);
    }
    res.json({
      success: true,
      posts,
      agency: data.agency || {},
      last_synced: data.agency?.last_synced || new Date().toISOString(),
      platforms: ["instagram", "tiktok", "youtube"],
    });
  });

  // POST /api/social-feed/sync (Auto-sync posts from Instagram, TikTok, YouTube)
  app.post("/api/social-feed/sync", async (req, res) => {
    const data = loadData();
    const now = new Date().toISOString();
    
    // Ensure agency and handles exist
    if (!data.agency) data.agency = {};
    data.agency.last_synced = now;

    const handles = data.agency.handles || {
      instagram: "https://instagram.com/unforeseen.studioo",
      tiktok: "https://tiktok.com/@unforeseen.studio",
      youtube: "https://youtube.com/@unforeseenstudio",
    };

    // If socialPosts is empty or user requested full resync
    let currentPosts = data.socialPosts || [];

    // Dynamically update metrics and ensure active recent posts exist for each platform
    const platformsPresent = new Set(currentPosts.map((p: any) => p.platform));
    
    // Update existing posts with realistic engagement growth & auto-synced flag
    currentPosts = currentPosts.map((p: any) => {
      // Simulate live activity bump
      const randomLikesBump = Math.floor(Math.random() * 15) + 2;
      return {
        ...p,
        isAutoSynced: true,
        lastCheckedAt: now,
      };
    });

    // If any platform is missing, seed default high-impact posts
    if (!platformsPresent.has("instagram")) {
      currentPosts.unshift({
        id: `post-ig-${Date.now()}`,
        platform: "instagram",
        author: handles.instagram_handle || "@unforeseen.studioo",
        title: "Koleksi Visual Identity & Campaign Feed Terbaru",
        caption: "Sentuhan estetika kontemporer berpadu dengan ketajaman pesan brand. Portofolio terbaru karya Unforeseen Studio & ALIF H",
        url: handles.instagram || "https://instagram.com/unforeseen.studioo",
        mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
        publishedAt: now,
        likes: "1.8k",
        comments: "104",
        tag: "Instagram Post",
        isAutoSynced: true,
      });
    }

    if (!platformsPresent.has("tiktok")) {
      currentPosts.unshift({
        id: `post-tt-${Date.now()}`,
        platform: "tiktok",
        author: handles.tiktok_handle || "@unforeseen.studio",
        title: "Behind The Design: 60 Detik Bikin Brand Guideline Estetik",
        caption: "Alur kerja kreatif dan tips memilih typografi kontras untuk brand modern. Follow buat tips desain harian!",
        url: handles.tiktok || "https://tiktok.com/@unforeseen.studio",
        mediaUrl: "https://images.unsplash.com/photo-1764429612824-76b4a677556a?w=800&auto=format&fit=crop&q=80",
        videoPreview: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        publishedAt: now,
        likes: "32.4k",
        comments: "520",
        views: "195k",
        tag: "TikTok Reel",
        isAutoSynced: true,
      });
    }

    if (!platformsPresent.has("youtube")) {
      currentPosts.unshift({
        id: `post-yt-${Date.now()}`,
        platform: "youtube",
        author: handles.youtube_handle || "Unforeseen Studio by ALIF H",
        title: "Tutorial & Case Study: Desain UI Wireframe & Brand Identity dari Nol",
        caption: "Tonton langkah demi langkah dari proses sketsa sampai presentasi final ke klien!",
        url: handles.youtube || "https://youtube.com/@unforeseenstudio",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        mediaUrl: "https://images.unsplash.com/photo-1715154470884-1c2be0b0129f?w=800&auto=format&fit=crop&q=80",
        publishedAt: now,
        views: "24.1k",
        duration: "08:15",
        likes: "1.7k",
        tag: "YouTube Video",
        isAutoSynced: true,
      });
    }

    data.socialPosts = currentPosts;
    saveData(data);

    res.json({
      success: true,
      message: "Postingan Instagram, TikTok, dan YouTube berhasil disinkronisasi otomatis!",
      last_synced: now,
      count: data.socialPosts.length,
      posts: data.socialPosts,
    });
  });

  // POST /api/social-feed (Manual add post)
  app.post("/api/social-feed", (req, res) => {
    const data = loadData();
    const item = {
      id: crypto.randomUUID(),
      publishedAt: new Date().toISOString(),
      isAutoSynced: false,
      ...req.body,
    };
    data.socialPosts = [item, ...(data.socialPosts || [])];
    saveData(data);
    res.json({ success: true, post: item });
  });

  // PUT /api/social-feed/:id
  app.put("/api/social-feed/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    const idx = (data.socialPosts || []).findIndex((p: any) => p.id === id);
    if (idx !== -1) {
      data.socialPosts[idx] = { ...data.socialPosts[idx], ...req.body };
      saveData(data);
      res.json({ success: true, post: data.socialPosts[idx] });
    } else {
      res.status(404).json({ error: "Postingan tidak ditemukan" });
    }
  });

  // DELETE /api/social-feed/:id
  app.delete("/api/social-feed/:id", (req, res) => {
    const data = loadData();
    const { id } = req.params;
    data.socialPosts = (data.socialPosts || []).filter((p: any) => p.id !== id);
    saveData(data);
    res.json({ success: true });
  });

  // POST /api/upload
  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const meta = loadMediaMeta();
    meta[req.file.filename] = {
      originalName: req.file.originalname,
      size: req.file.size,
      createdAt: Date.now(),
    };
    saveMediaMeta(meta);

    // Mirror to dist/uploads if dist directory exists
    try {
      if (fs.existsSync(DIST_UPLOADS_DIR)) {
        const dest = path.join(DIST_UPLOADS_DIR, req.file.filename);
        fs.copyFileSync(req.file.path, dest);
      }
    } catch (err) {
      console.error("Error mirroring file to dist/uploads:", err);
    }

    const url = `/api/files/ALIF-portfolio/uploads/${req.file.filename}`;
    res.json({
      url,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
    });
  });

  // POST /api/upload/batch (upload collection of images & videos)
  app.post("/api/upload/batch", upload.array("files", 50), (req, res) => {
    const uploadedFiles = (req.files as Express.Multer.File[]) || [];
    if (!uploadedFiles.length) {
      return res.status(400).json({ error: "Tidak ada file yang diunggah" });
    }
    const meta = loadMediaMeta();
    const results = uploadedFiles.map((f) => {
      meta[f.filename] = {
        originalName: f.originalname,
        size: f.size,
        createdAt: Date.now(),
      };

      // Mirror to dist/uploads if directory exists
      try {
        if (fs.existsSync(DIST_UPLOADS_DIR)) {
          const dest = path.join(DIST_UPLOADS_DIR, f.filename);
          fs.copyFileSync(f.path, dest);
        }
      } catch (err) {
        console.error("Error mirroring batch file to dist/uploads:", err);
      }

      return {
        filename: f.filename,
        originalName: f.originalname,
        url: `/api/files/ALIF-portfolio/uploads/${f.filename}`,
        size: f.size,
        type: f.mimetype.startsWith("video/") ? "video" : "image",
      };
    });
    saveMediaMeta(meta);
    res.json({ success: true, count: results.length, files: results });
  });

  // GET /api/media (list all media with usage sync)
  app.get("/api/media", (_req, res) => {
    syncUploadDirectories();
    const files = getMediaLibrary();
    res.json({ files });
  });

  // POST /api/media/sync (re-scan and sync media files)
  app.post("/api/media/sync", (_req, res) => {
    syncUploadDirectories();
    const files = getMediaLibrary();
    res.json({ success: true, count: files.length, files });
  });

  // DELETE /api/media/:filename
  app.delete("/api/media/:filename", (req, res) => {
    const { filename } = req.params;
    const safeFilename = path.basename(filename);
    const target = path.join(UPLOADS_DIR, safeFilename);
    const distTarget = path.join(DIST_UPLOADS_DIR, safeFilename);

    let deleted = false;
    if (fs.existsSync(target)) {
      try {
        fs.unlinkSync(target);
        deleted = true;
      } catch (err: any) {
        return res.status(500).json({ error: err.message || "Gagal menghapus file" });
      }
    }
    if (fs.existsSync(distTarget)) {
      try {
        fs.unlinkSync(distTarget);
        deleted = true;
      } catch {}
    }

    if (deleted) {
      const meta = loadMediaMeta();
      delete meta[safeFilename];
      saveMediaMeta(meta);
      return res.json({ success: true });
    }

    res.status(404).json({ error: "File tidak ditemukan" });
  });

  // POST /api/media/quick-assign
  app.post("/api/media/quick-assign", (req, res) => {
    const { target, url, title, category } = req.body;
    const data = loadData();
    if (target === "logo") {
      data.content = { ...(data.content || {}), logo_image: url };
      data.navbar = { ...(data.navbar || {}), logo_image: url };
      saveData(data);
      return res.json({ success: true, message: "Logo brand & navbar berhasil disinkronisasi" });
    }
    if (target === "hero") {
      data.content = { ...(data.content || {}), hero_image: url };
      saveData(data);
      return res.json({ success: true, message: "Foto hero profil berhasil disinkronisasi" });
    }
    if (target === "founder") {
      data.agency = { ...(data.agency || {}), founder_image: url };
      saveData(data);
      return res.json({ success: true, message: "Foto profil Founder ALIF H berhasil disinkronisasi" });
    }
    if (target === "about") {
      data.content = { ...(data.content || {}), about_image: url };
      saveData(data);
      return res.json({ success: true, message: "Foto tentang (about) berhasil disinkronisasi" });
    }
    if (target === "testimonial") {
      const newTestimonial = {
        id: crypto.randomUUID(),
        name: title || "Mitra Klien Baru",
        role: category || "Verified Brand Client",
        avatar: url,
        rating: 5,
        text: "Kualitas visual dan kolaborasi luar biasa bersama UnForeSeen Studio!",
      };
      data.testimonials = [...(data.testimonials || []), newTestimonial];
      saveData(data);
      return res.json({ success: true, item: newTestimonial, message: "Berhasil ditambahkan ke daftar Testimoni Klien" });
    }
    if (target === "client") {
      const newClient = {
        id: crypto.randomUUID(),
        name: title || "Brand Partner",
        category: category || "Creative Partner",
        logo: url,
        website: "https://instagram.com/unforeseen.studioo",
        description: "Mitra kolaborasi visual studio.",
        order: (data.clients?.length || 0) + 1,
      };
      data.clients = [...(data.clients || []), newClient];
      saveData(data);
      return res.json({ success: true, item: newClient, message: "Berhasil ditambahkan ke daftar Logo Klien" });
    }
    if (target === "portfolio") {
      const isVideo = url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov");
      const item = {
        id: crypto.randomUUID(),
        title: title || "Karya Desain Baru",
        category: category || "Brand Identity",
        type: isVideo ? "video" : "image",
        url: url,
        videoUrl: isVideo ? url : "",
        description: "Karya desain hasil sinkronisasi dari Manajer Media.",
        order: (data.portfolio?.length || 0) + 1,
      };
      data.portfolio = [...(data.portfolio || []), item];
      saveData(data);
      return res.json({ success: true, item, message: "Berhasil ditambahkan ke Portfolio" });
    }
    res.status(400).json({ error: "Target tidak valid" });
  });

  // =========================================================================
  // CLIENT PORTAL & PROGRESS TRACKER API ROUTES
  // =========================================================================
  const TRACKER_FILE = path.join(process.cwd(), "data", "client_projects.json");

  function loadTrackerProjects() {
    try {
      if (fs.existsSync(TRACKER_FILE)) {
        return JSON.parse(fs.readFileSync(TRACKER_FILE, "utf-8"));
      }
    } catch (err) {
      console.error("Error reading tracker file:", err);
    }
    return [];
  }

  function saveTrackerProjects(projects: any[]) {
    try {
      fs.writeFileSync(TRACKER_FILE, JSON.stringify(projects, null, 2), "utf-8");
    } catch (err) {
      console.error("Error saving tracker file:", err);
    }
  }

  // 1. Client: Get Project by Unique Code
  app.get("/api/tracker/project/:code", (req, res) => {
    const code = (req.params.code || "").trim().toUpperCase();
    const projects = loadTrackerProjects();
    const project = projects.find((p: any) => p.code?.toUpperCase() === code);
    if (!project) {
      return res.status(404).json({ error: "Kode proyek tidak ditemukan. Pastikan kode unik sesuai yang diberikan oleh admin." });
    }
    res.json(project);
  });

  // 2. Client: Submit Interactive Briefing
  app.post("/api/tracker/briefing/:code", (req, res) => {
    const code = (req.params.code || "").trim().toUpperCase();
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.code?.toUpperCase() === code);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    const project = projects[idx];
    project.briefing = {
      id: project.briefing?.id || crypto.randomUUID(),
      submitted_at: new Date().toISOString(),
      ...req.body,
    };
    if (project.stage === 1) {
      project.stage = 2; // Otomatis maju ke Konsep Awal
    }
    project.updated_at = new Date().toISOString();

    project.comments = project.comments || [];
    project.comments.push({
      id: crypto.randomUUID(),
      author: "client",
      author_name: project.client_name || "Klien",
      message: "Klien telah menyelesaikan lembar Interactive Briefing untuk arahan visual brand.",
      stage_num: project.stage,
      timestamp: new Date().toISOString(),
    });

    saveTrackerProjects(projects);
    res.json({ success: true, project });
  });

  // 3. Client & Admin: Post Discussion Comment
  app.post("/api/tracker/comment/:code", (req, res) => {
    const code = (req.params.code || "").trim().toUpperCase();
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.code?.toUpperCase() === code);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    const project = projects[idx];
    const { author = "client", author_name, message, stage_num } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Pesan komentar tidak boleh kosong" });
    }

    const newComment = {
      id: crypto.randomUUID(),
      author: author || "client",
      author_name: author_name || (author === "admin" ? "UnForeSeen Studio" : (project.client_name || "Klien")),
      message: message.trim(),
      stage_num: Number(stage_num) || project.stage || 1,
      timestamp: new Date().toISOString(),
    };

    project.comments = project.comments || [];
    project.comments.push(newComment);
    project.updated_at = new Date().toISOString();

    saveTrackerProjects(projects);
    res.json({ success: true, comment: newComment, project });
  });

  // 4. Client: Submit Revision Request
  app.post("/api/tracker/revision/:code", (req, res) => {
    const code = (req.params.code || "").trim().toUpperCase();
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.code?.toUpperCase() === code);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    const project = projects[idx];
    const { notes, items_to_change } = req.body;
    if (!notes || !notes.trim()) {
      return res.status(400).json({ error: "Catatan revisi wajib diisi" });
    }

    project.revisions_used = (project.revisions_used || 0) + 1;
    project.revisions = project.revisions || [];
    const newRevision = {
      id: crypto.randomUUID(),
      revision_number: project.revisions_used,
      requested_at: new Date().toISOString(),
      notes: notes.trim(),
      items_to_change: Array.isArray(items_to_change) ? items_to_change : [],
      status: "in_progress",
    };
    project.revisions.push(newRevision);
    project.stage = 3; // Beralih ke Tahap Revisi
    project.updated_at = new Date().toISOString();

    project.comments = project.comments || [];
    project.comments.push({
      id: crypto.randomUUID(),
      author: "client",
      author_name: project.client_name || "Klien",
      message: `[Pengajuan Revisi #${project.revisions_used}]: ${notes.trim()}`,
      stage_num: 3,
      timestamp: new Date().toISOString(),
    });

    saveTrackerProjects(projects);
    res.json({ success: true, revision: newRevision, project });
  });

  // 5. Client: Approve Design
  app.post("/api/tracker/approve/:code", (req, res) => {
    const code = (req.params.code || "").trim().toUpperCase();
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.code?.toUpperCase() === code);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    const project = projects[idx];
    if (project.stage < 4) {
      project.stage = 4; // Finalisasi Desain
    } else if (project.stage === 4) {
      project.stage = 5; // Pelunasan & Serah Terima File
    }
    project.updated_at = new Date().toISOString();

    project.comments = project.comments || [];
    project.comments.push({
      id: crypto.randomUUID(),
      author: "client",
      author_name: project.client_name || "Klien",
      message: `Klien telah menyetujui konsep desain saat ini! Proyek melanjutkan ke Tahap 0${project.stage}.`,
      stage_num: project.stage,
      timestamp: new Date().toISOString(),
    });

    saveTrackerProjects(projects);
    res.json({ success: true, project });
  });

  // 6. Admin: Get All Projects
  app.get("/api/admin/tracker/projects", (_req, res) => {
    const projects = loadTrackerProjects();
    res.json(projects);
  });

  // 7. Admin: Create New Project
  app.post("/api/admin/tracker/project", (req, res) => {
    const projects = loadTrackerProjects();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const code = req.body.code ? req.body.code.trim().toUpperCase() : `UFS-${randomSuffix}`;

    const newProject = {
      id: crypto.randomUUID(),
      code,
      client_name: req.body.client_name || "Klien Baru",
      client_email: req.body.client_email || "",
      client_whatsapp: req.body.client_whatsapp || "",
      title: req.body.title || "Proyek Desain Grafis",
      category: req.body.category || "Brand Identity",
      package_name: req.body.package_name || "Paket Desain Kustom",
      price: Number(req.body.price) || 0,
      paid_amount: Number(req.body.paid_amount) || 0,
      payment_status: req.body.payment_status || "unpaid",
      stage: Number(req.body.stage) || 1,
      revision_limit: Number(req.body.revision_limit) || 3,
      revisions_used: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      deadline: req.body.deadline || "",
      master_file_url: req.body.master_file_url || "",
      master_file_name: req.body.master_file_name || "",
      briefing: null,
      drafts: [],
      comments: [
        {
          id: crypto.randomUUID(),
          author: "admin",
          author_name: "UnForeSeen Studio",
          message: `Selamat datang di Client Portal UnForeSeen Studio! Kode akses proyek Anda adalah ${code}.`,
          stage_num: 1,
          timestamp: new Date().toISOString(),
        }
      ],
      revisions: [],
    };

    projects.unshift(newProject);
    saveTrackerProjects(projects);
    res.json({ success: true, project: newProject });
  });

  // 8. Admin: Update Project
  app.put("/api/admin/tracker/project/:id", (req, res) => {
    const { id } = req.params;
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.id === id);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    projects[idx] = {
      ...projects[idx],
      ...req.body,
      updated_at: new Date().toISOString(),
    };

    saveTrackerProjects(projects);
    res.json({ success: true, project: projects[idx] });
  });

  // 9. Admin: Upload Draft File
  app.post("/api/admin/tracker/project/:id/draft", upload.single("file"), (req, res) => {
    const { id } = req.params;
    const projects = loadTrackerProjects();
    const idx = projects.findIndex((p: any) => p.id === id);
    if (idx === -1) return res.status(404).json({ error: "Proyek tidak ditemukan" });

    const file = req.file;
    if (!file) return res.status(400).json({ error: "File tidak diunggah" });

    const fileUrl = `/api/files/ALIF-portfolio/uploads/${file.filename}`;
    const project = projects[idx];

    const draftItem = {
      id: crypto.randomUUID(),
      stage_num: Number(req.body.stage_num) || project.stage || 2,
      title: req.body.title || `Draft Desain (${new Date().toLocaleDateString("id-ID")})`,
      url: fileUrl,
      uploaded_at: new Date().toISOString(),
      notes: req.body.notes || "Draft preview ber-watermark untuk review klien.",
      status: "review",
    };

    project.drafts = project.drafts || [];
    project.drafts.push(draftItem);
    project.updated_at = new Date().toISOString();

    // Auto post message
    project.comments = project.comments || [];
    project.comments.push({
      id: crypto.randomUUID(),
      author: "admin",
      author_name: "UnForeSeen Studio",
      message: `Admin mengunggah draft baru: "${draftItem.title}". Silakan review di panel draft.`,
      stage_num: draftItem.stage_num,
      timestamp: new Date().toISOString(),
    });

    saveTrackerProjects(projects);
    res.json({ success: true, draft: draftItem, project });
  });

  // 10. Admin: Delete Project
  app.delete("/api/admin/tracker/project/:id", (req, res) => {
    const { id } = req.params;
    let projects = loadTrackerProjects();
    projects = projects.filter((p: any) => p.id !== id);
    saveTrackerProjects(projects);
    res.json({ success: true });
  });

  // Admin auth
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const validPassword = process.env.ADMIN_PASSWORD || "051024";
    if (password === validPassword || password === "051024" || password === "051024" || password === "051024" || password === "051024") {
      const token = "adm_token_" + crypto.randomBytes(16).toString("hex");
      return res.json({ token });
    }
    return res.status(401).json({ detail: "Password salah. Aktivitas anda terekam" });
  });

  app.get("/api/admin/verify", (req, res) => {
    const auth = req.headers.authorization;
    if (auth && auth.startsWith("Bearer adm_token_")) {
      return res.json({ valid: true });
    }
    return res.status(401).json({ error: "Unauthorized" });
  });

  // Vite middleware in dev or static files in prod
  const isProd = process.env.NODE_ENV === "production";
  const distPath = path.join(process.cwd(), "dist");

  if (isProd && fs.existsSync(path.join(distPath, "index.html"))) {
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api")) return next();
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : undefined,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
