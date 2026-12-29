import React, { createContext, useContext, useState, useEffect } from "react";

export const LANGUAGES = [
  { code: "en", label: "English", flag: "EN", native: "English", short: "EN" },
  { code: "id", label: "Indonesia", flag: "ID", native: "Bahasa Indonesia", short: "ID" },
  { code: "ms", label: "Melayu", flag: "MS", native: "Bahasa Melayu", short: "MS" }
];

export const translations = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.services": "Packages & Services",
    "nav.services_catalog": "Services Catalog & Reviews",
    "nav.services_pricing": "Service Packages & Pricing",
    "nav.services_desc": "Brand identity & commercial visual manipulation catalog",
    "nav.payment": "Payment & Support",
    "nav.payment_desc": "Scan official QRIS for invoice settlement or creator appreciation",
    "nav.portal": "Track Project Progress",
    "nav.portal_desc": "Check milestones, submit revisions & download drafts via Access Code",
    "nav.testimonials": "Client Testimonials",
    "nav.testimonials_desc": "Verified client reviews, 5.0 star ratings & studio feedback",
    "nav.calculator": "Project Cost Estimator",
    "nav.calculator_desc": "Calculate estimated budgets & generate instant briefs online",
    "nav.team": "Studio Team",
    "nav.help": "Help Center",
    "nav.contact": "Contact Us",
    "nav.admin": "Admin",
    "nav.switch_lang": "Language",

    // Hero / StudioTopSection
    "hero.badge": "Creative Design Studio",
    "hero.tagline": "Not the same, if you compare",
    "hero.sub_tagline": "A thousand solutions in a single communication.",
    "hero.cta_pricing": "View Packages & Pricing",
    "hero.cta_project": "Start Project with Studio",
    "hero.cta_portfolio": "View Portfolio Showcase",
    "hero.stat_1": "Successful Design Campaigns",
    "hero.stat_2": "Client Satisfaction Rate",
    "hero.stat_3": "Social Media Reach",
    "hero.stat_4": "Client Partnership Rating",
    
    // Founder / Mystery Section
    "founder.badge": "Behind the Studio Scenes",
    "founder.title_prefix": "Behind Every Great Studio, There is a ",
    "founder.title_highlight": "Brilliant Team",
    "founder.desc_1": "Behind every character-driven visual piece, premium brand identity, and captivating motion video stands a team of dedicated creators crafting visual strategies behind the scenes.",
    "founder.desc_2": "Led directly by the creative director with the support of UnForeSeen Studio talents, combining audience psychology with world-class execution standards for local and global brands.",
    "founder.cta_team": "Meet the Entire Studio Team →",
    "founder.verified": "Team Profile & UnForeSeen Studio",
    "founder.stamp": "Key Studio Figure",

    // Marquee
    "marquee.1": "Brand Identity",
    "marquee.2": "Commercial Editing",
    "marquee.3": "Wireframe Design",
    "marquee.4": "Motion Reel",
    "marquee.5": "Social Media Campaign",
    "marquee.6": "Packaging & Label",

    // Client Logos
    "clients.title": "Trusted Brands & Clients",

    // Portfolio
    "portfolio.badge": "Curated Project Showcase",
    "portfolio.title_1": "FEATURED",
    "portfolio.title_2": "PROJECTS",
    "portfolio.desc": "Explore UnForeSeen Studio's signature works across Graphic Design, Motion Graphics, and Commercial Editing.",
    "portfolio.view_details": "View Project Details",
    "portfolio.count_text": "Displaying {count} Featured Projects in category",
    "portfolio.items_count": "{count} Projects",
    "portfolio.slide_prev": "Slide Left",
    "portfolio.slide_next": "Slide Right",
    "portfolio.empty_category": "New works in this category are coming soon.",
    "portfolio.modal_close": "Close",
    "portfolio.gallery": "Photo Gallery",
    "portfolio.photo_count": "Photo {current} / {total}",
    "portfolio.view_live": "View Live / Behance",
    "portfolio.order_similar": "Order Similar Design",

    // Categories
    "cat.all": "All",
    "cat.graphic_design": "Graphic Design",
    "cat.motion_graphics": "Motion Graphics",
    "cat.commercial_editing": "Commercial Editing",
    "cat.brand_identity": "Brand Identity",
    "cat.visual_event": "Visual Event",
    "cat.illustration_print": "Illustration & Print",
    "cat.wireframe_design": "Wireframe Design",

    // Page Previews
    "previews.badge": "Design Ecosystem & Navigation",
    "previews.title": "Explore Core Pages",
    "previews.desc": "Fast access to integrated service catalogs, client testimonials, creative studio team, and studio guidelines.",
    "previews.services_title": "Packages & Services",
    "previews.services_sub": "4 Core Studio Pillars",
    "previews.services_desc": "Flexible integrated packages: Brand Identity, Wireframe Design, Motion Video, and commercial campaigns.",
    "previews.services_cta": "View Packages & Pricing",
    "previews.testi_title": "Client Testimonials",
    "previews.testi_sub": "Brand Reviews",
    "previews.testi_desc": "★ 5.0 satisfaction score from trusted business partners, lifestyle brands, and enterprises.",
    "previews.testi_cta": "Open Client Reviews",
    "previews.team_title": "Studio Team",
    "previews.team_sub": "Creative Leadership",
    "previews.team_desc": "Get to know the creative collective led by Founder ALIF H alongside visual strategists and animators.",
    "previews.team_cta": "Meet Studio Team",
    "previews.help_title": "Help Center",
    "previews.help_sub": "Workflow & Policies",
    "previews.help_desc": "Complete insights on 50% down-payment terms, revision guarantees, 100% commercial copyright, and master files.",
    "previews.help_cta": "Open Help Center",
    "previews.banner_title": "Meet the Minds & Creative Team Behind UnForeSeen Studio",
    "previews.banner_desc": "Professional profiles of graphic designers, visual strategists, digital imaging artists, and brand identity creators.",
    "previews.banner_cta": "Meet Studio Team",

    // Contact CTA
    "contact.badge": "Contact Us",
    "contact.title_1": "Ready to Bring Your",
    "contact.title_highlight": "Design Project",
    "contact.title_2": "to Life?",
    "contact.desc": "Have a new brand idea, need high-converting wireframes, or looking for stop-scroll commercial social visuals? Discuss your vision with us now.",
    "contact.chat_wa": "Chat via WhatsApp",
    "contact.box_title": "Effortless Design Consultation",
    "contact.p1_title": "Fast & Open Response",
    "contact.p1_desc": "Direct WhatsApp discussion with no unnecessary red tape.",
    "contact.p2_title": "Guaranteed Quality & Originality",
    "contact.p2_desc": "Original vectors, refined typography, and precision layouts tailored for your business.",
    "contact.p3_title": "Free Initial Consultation",
    "contact.p3_desc": "Receive expert creative direction and package recommendations with zero commitment.",
    "contact.box_cta": "Start Free Consultation",

    // Footer
    "footer.tagline": "Creative Studio & Visual Design empowering brands to stand out with high-impact aesthetics.",
    "footer.nav_title": "Studio Navigation",
    "footer.social_title": "Social Media",
    "footer.copyright": "© 2026 UnForeSeen Studio. Built with heart.",
    "footer.back_to_top": "Back to Top",

    // Common
    "common.back_home": "Back to Home",
    "common.loading": "Loading Studio Experience...",
    "common.read_more": "Read More",
    "common.send": "Send Message",
    "common.save": "Save Changes",
    "common.close": "Close",

    // Team Page
    "team.badge": "Studio Team & Talents",
    "team.title": "Creative Collective Behind",
    "team.desc": "Led directly by ALIF H alongside multidisciplinary talents dedicated to brand identity, image manipulation design, packaging, and visual strategies.",
    "team.core_talents": "3 Core Studio Talents",
    "team.culture_badge": "Team Principles & Work Culture",
    "team.culture_title": "Uncompromising Professional Standards",
    "team.culture_desc": "We believe exceptional visual design stems from focused collaboration, technical mastery, and disciplined timelines.",
    "team.culture_1_title": "Precision & Original Vectors",
    "team.culture_1_desc": "Every visual layout is crafted bespoke without generic mass templates.",
    "team.culture_2_title": "Digital Imaging Artistry",
    "team.culture_2_desc": "High-fidelity composite manipulation and retouching adhering to global standards.",
    "team.cta_title": "Ready to Collaborate with Our Team?",
    "team.cta_desc": "Get in touch directly to discuss your project brief, image manipulation needs, or brand design requirements.",

    // Testimonials Page
    "testi.badge": "Verified Client Reviews",
    "testi.title": "What Clients Say About",
    "testi.desc": "Real stories and verified experiences from business partners, startups, and enterprises scaling their visual presence with UnForeSeen Studio.",
    "testi.featured": "Featured Review",
    "testi.all_reviews": "All Client Testimonials",
    "testi.satisfaction": "Satisfaction Score",
    "testi.cta_title": "Ready for High-Converting Visuals?",
    "testi.cta_desc": "Join dozens of satisfied brands who transformed their digital presence.",

    // Help Page
    "help.badge": "Comprehensive FAQ & Studio Policies",
    "help.title": "How Can We Help You?",
    "help.desc": "Find answers regarding design collaboration, payment terms, revision rounds, and commercial copyright ownership.",
    "help.search_placeholder": "Search topics (e.g. revisions, payments, copyright, files)...",
    "help.all_faqs": "Frequently Asked Questions",
    "help.contact_support": "Still have questions? Chat with our team anytime.",

    // Payment Page
    "pay.badge": "OFFICIAL PAYMENT & CREATOR APPRECIATION",
    "pay.title": "Official QRIS Payment & Support",
    "pay.subtitle": "Scan the official QRIS code below using your preferred Mobile Banking or E-Wallet app for milestone invoices, initial deposit, or tip appreciation.",
    "pay.supported": "Supports all Mobile Banking (BCA, Mandiri, BRI, BNI, CIMB, Permata, Jago) & E-Wallets (GoPay, OVO, DANA, ShopeePay, LinkAja).",
    "pay.download": "Download QRIS Image",
    "pay.confirm_wa": "Confirm Payment via WhatsApp",
    "pay.step_1": "1. Open Banking / E-Wallet app",
    "pay.step_2": "2. Scan or upload downloaded QRIS",
    "pay.step_3": "3. Enter nominal amount & confirm transfer",
    "pay.step_4": "4. Send proof to WhatsApp for verification",

    // Calculator Page
    "calc.badge": "Interactive Project Estimator",
    "calc.title": "Calculate Budget & Instant Brief",
    "calc.desc": "Select service pillars, tailor deliverables, choose turnaround speed, and generate a transparent project brief in seconds.",
    "calc.category_label": "1. Select Project Category",
    "calc.addons_label": "2. Select Desired Add-ons",
    "calc.speed_label": "3. Production Speed",
    "calc.speed_normal": "Standard (Normal Pace)",
    "calc.speed_express": "Priority Express (+30%)",
    "calc.info_label": "4. Your Information",
    "calc.name": "Full Name",
    "calc.company": "Company / Brand Name",
    "calc.notes": "Brief Notes / Specific Needs",
    "calc.summary": "Estimate Summary",
    "calc.total": "Estimated Total",
    "calc.send_brief": "Send Brief to WhatsApp"
  },
  id: {
    // Nav
    "nav.home": "Beranda",
    "nav.services": "Paket & Layanan",
    "nav.services_catalog": "Katalog Layanan & Testimoni",
    "nav.services_pricing": "Paket Layanan & Harga",
    "nav.services_desc": "Katalog brand identity & image manipulation design",
    "nav.payment": "Pembayaran & Support",
    "nav.payment_desc": "Scan QRIS resmi untuk pelunasan proyek atau apresiasi kreator",
    "nav.portal": "Lacak Progres Proyek",
    "nav.portal_desc": "Cek tahapan desain, kirim revisi & unduh draft via Access Code",
    "nav.testimonials": "Testimoni Klien",
    "nav.testimonials_desc": "Ulasan kepuasan, rating bintang & feedback proyek mitra studio",
    "nav.calculator": "Kalkulator Estimasi Proyek",
    "nav.calculator_desc": "Hitung estimasi biaya & buat brief instan secara online",
    "nav.team": "Tim Studio",
    "nav.help": "Bantuan",
    "nav.contact": "Hubungi Kami",
    "nav.admin": "Admin",
    "nav.switch_lang": "Bahasa",

    // Hero / StudioTopSection
    "hero.badge": "Creative Design Studio",
    "hero.tagline": "Not the same, if you compare",
    "hero.sub_tagline": "A thousand solutions in a single communication.",
    "hero.cta_pricing": "Lihat Paket Layanan & Harga",
    "hero.cta_project": "Mulai Proyek Bersama Studio",
    "hero.cta_portfolio": "Lihat Portfolio Karya",
    "hero.stat_1": "Kampanye Desain Sukses",
    "hero.stat_2": "Tingkat Kepuasan Klien",
    "hero.stat_3": "Jangkauan Audiens Sosmed",
    "hero.stat_4": "Rating Kemitraan Klien",
    
    // Founder / Mystery Section
    "founder.badge": "Di Balik Layar Studio",
    "founder.title_prefix": "Di Balik Studio Terbaik, Ada ",
    "founder.title_highlight": "Sosok yang Hebat",
    "founder.desc_1": "Di balik setiap karya visual berkarakter, identitas brand berkelas, dan video motion yang memikat, berdiri sosok kreator berdedikasi tinggi bersama tim talenta studio yang menyusun strategi terbaik di balik layar.",
    "founder.desc_2": "Dipimpin langsung oleh Creative Director dan dukungan tim UnForeSeen Studio dengan memadukan riset psikologi visual dengan standar eksekusi kelas dunia untuk puluhan brand lokal maupun global.",
    "founder.cta_team": "Lihat Seluruh Tim Studio →",
    "founder.verified": "Profil Tim & UnForeSeen Studio",
    "founder.stamp": "Sosok Kunci Studio",

    // Marquee
    "marquee.1": "Brand Identity",
    "marquee.2": "Commercial Editing",
    "marquee.3": "Wireframe Design",
    "marquee.4": "Motion Reel",
    "marquee.5": "Kampanye Sosmed",
    "marquee.6": "Kemasan & Label",

    // Client Logos
    "clients.title": "Brand & Klien Terpercaya",

    // Portfolio
    "portfolio.badge": "Koleksi Proyek Pilihan",
    "portfolio.title_1": "FEATURED",
    "portfolio.title_2": "PROJECTS",
    "portfolio.desc": "Menelusuri karya pilihan UnForeSeen Studio berdasarkan kategori Design Grafis, Motion Grafis, dan Editing Komersil.",
    "portfolio.view_details": "Lihat Detail Proyek",
    "portfolio.count_text": "Menampilkan {count} Project Terbaik dalam kategori",
    "portfolio.items_count": "{count} Karya",
    "portfolio.slide_prev": "Geser Kiri",
    "portfolio.slide_next": "Geser Kanan",
    "portfolio.empty_category": "Karya terbaru dalam kategori ini segera hadir.",
    "portfolio.modal_close": "Tutup",
    "portfolio.gallery": "Galeri Foto",
    "portfolio.photo_count": "Foto {current} / {total}",
    "portfolio.view_live": "Lihat Live / Behance",
    "portfolio.order_similar": "Pesan Desain Serupa",

    // Categories
    "cat.all": "Semua",
    "cat.graphic_design": "Design Grafis",
    "cat.motion_graphics": "Motion Grafis",
    "cat.commercial_editing": "Editing Komersil",
    "cat.brand_identity": "Brand Identity",
    "cat.visual_event": "Visual Event",
    "cat.illustration_print": "Illustration & Print",
    "cat.wireframe_design": "Wireframe Design",

    // Page Previews
    "previews.badge": "Ekosistem Desain & Navigasi",
    "previews.title": "Eksplorasi Halaman Utama",
    "previews.desc": "Akses cepat ke katalog paket layanan terintegrasi, ulasan kepuasan klien, tim studio, dan pusat panduan studio.",
    "previews.services_title": "Paket & Layanan",
    "previews.services_sub": "4 Pilar Layanan Studio",
    "previews.services_desc": "Pilihan paket fleksibel terintegrasi: Brand Identity, Wireframe Design, Motion Video hingga materi kampanye komersial.",
    "previews.services_cta": "Lihat Paket & Harga",
    "previews.testi_title": "Testimoni Klien",
    "previews.testi_sub": "Ulasan Brand",
    "previews.testi_desc": "Tingkat kepuasan ★ 5.0 dari mitra bisnis, brand lifestyle & UMKM yang puas dengan hasil visual.",
    "previews.testi_cta": "Buka Testimoni Klien",
    "previews.team_title": "Tim Studio",
    "previews.team_sub": "Creative Leadership",
    "previews.team_desc": "Ketahui tim kreatif yang dipimpin langsung Founder ALIF H bersama visual strategist dan animator.",
    "previews.team_cta": "Kenali Tim Studio",
    "previews.help_title": "Pusat Bantuan",
    "previews.help_sub": "Alur & Kebijakan",
    "previews.help_desc": "Informasi lengkap tentang termin pembayaran DP 50%, garansi revisi, hak cipta 100%, dan master file resolusi tinggi.",
    "previews.help_cta": "Buka Pusat Bantuan",
    "previews.banner_title": "Kenali Sosok & Tim Kreatif di Balik UnForeSeen Studio",
    "previews.banner_desc": "Profil profesional desainer grafis, visual strategist, digital imaging artist, dan perancang identitas brand studio.",
    "previews.banner_cta": "Kenali Tim Studio",

    // Contact CTA
    "contact.badge": "Hubungi Kami",
    "contact.title_1": "Siap Mewujudkan",
    "contact.title_highlight": "Proyek Desain",
    "contact.title_2": "Anda?",
    "contact.desc": "Punya ide brand baru, butuh perancangan wireframe, atau ingin materi visual media sosial yang berdampak tinggi? Diskusikan kebutuhan Anda bersama kami sekarang.",
    "contact.chat_wa": "Chat via WhatsApp",
    "contact.box_title": "Konsultasi Desain Praktis",
    "contact.p1_title": "Respon Cepat & Terbuka",
    "contact.p1_desc": "Diskusi kebutuhan proyek langsung via WhatsApp tanpa birokrasi rumit.",
    "contact.p2_title": "Kualitas & Orisinalitas Terjamin",
    "contact.p2_desc": "Aset vektor, tipografi, dan komposisi orisinal siap pakai untuk skala bisnis Anda.",
    "contact.p3_title": "Konsultasi Awal Bebas Biaya",
    "contact.p3_desc": "Tanyakan arahan visual dan rekomendasi paket yang paling sesuai.",
    "contact.box_cta": "Mulai Konsultasi Gratis",

    // Footer
    "footer.tagline": "Creative Studio & Desain Visual yang membantu brand tampil beda lewat visual berdaya pikat tinggi.",
    "footer.nav_title": "Navigasi Studio",
    "footer.social_title": "Sosial Media",
    "footer.copyright": "© 2026 UnForeSeen Studio. Dibuat dengan penuh hati.",
    "footer.back_to_top": "Kembali ke Atas",

    // Common
    "common.back_home": "Kembali ke Beranda",
    "common.loading": "Memuat Beranda Studio...",
    "common.read_more": "Baca Selengkapnya",
    "common.send": "Kirim Pesan",
    "common.save": "Simpan Perubahan",
    "common.close": "Tutup",

    // Team Page
    "team.badge": "Tim & Talenta Studio",
    "team.title": "Kolektif Kreatif di Balik",
    "team.desc": "Dipimpin langsung oleh ALIF H bersama talenta multidisiplin yang berdedikasi dalam identitas merek, perancangan image manipulation design, kemasan produk, dan strategi visual berstandar global.",
    "team.core_talents": "3 Talenta Inti Studio",
    "team.culture_badge": "Prinsip & Budaya Kerja Tim",
    "team.culture_title": "Standar Profesional Tanpa Kompromi",
    "team.culture_desc": "Kami percaya bahwa visual yang bernilai tinggi lahir dari kolaborasi terarah, penguasaan teknis mendalam, dan kedisiplinan jadwal kerja yang terukur.",
    "team.culture_1_title": "Vektor Presisi & Orisinal",
    "team.culture_1_desc": "Semua rancangan dibuat manual tanpa template instan generik.",
    "team.culture_2_title": "Digital Imaging Artist",
    "team.culture_2_desc": "Komposisi visual manipulasi dan retouching presisi tinggi berstandar global.",
    "team.cta_title": "Siap Memulai Kolaborasi Bersama Tim Kami?",
    "team.cta_desc": "Hubungi kami langsung untuk mendiskusikan brief proyek, kebutuhan image manipulation design, atau perancangan identitas brand Anda.",

    // Testimonials Page
    "testi.badge": "Review Klien Terverifikasi",
    "testi.title": "Apa Kata Klien Tentang",
    "testi.desc": "Kisah nyata dan pengalaman kemitraan dari pelaku bisnis, startup, dan korporat yang mempercayakan identitas visual mereka kepada UnForeSeen Studio.",
    "testi.featured": "Review Unggulan",
    "testi.all_reviews": "Semua Testimoni Klien",
    "testi.satisfaction": "Skor Kepuasan",
    "testi.cta_title": "Siap Mendapatkan Hasil Visual Berkualitas?",
    "testi.cta_desc": "Bergabunglah bersama puluhan brand yang telah bertumbuh dengan visual memukau.",

    // Help Page
    "help.badge": "Pusat Bantuan & Kebijakan Studio",
    "help.title": "Ada Yang Bisa Kami Bantu?",
    "help.desc": "Temukan jawaban cepat seputar kolaborasi desain, ketentuan pembayaran, batas revisi, hingga hak kepemilikan komersial.",
    "help.search_placeholder": "Cari topik (misal: revisi, pembayaran, hak cipta, file)...",
    "help.all_faqs": "Pertanyaan yang Sering Diajukan",
    "help.contact_support": "Masih ada pertanyaan? Hubungi tim kami kapan saja.",

    // Payment Page
    "pay.badge": "PEMBAYARAN RESMI & SUPPORT APRESIASI",
    "pay.title": "Pusat Pembayaran & Support QRIS",
    "pay.subtitle": "Scan kode QRIS resmi di bawah ini menggunakan aplikasi M-Banking atau E-Wallet pilihan Anda untuk pembayaran termin proyek, DP invoice, atau tip apresiasi.",
    "pay.supported": "Mendukung seluruh M-Banking (BCA, Mandiri, BRI, BNI, CIMB, Permata, Jago) & E-Wallet (GoPay, OVO, DANA, ShopeePay, LinkAja).",
    "pay.download": "Unduh Gambar QRIS",
    "pay.confirm_wa": "Konfirmasi Pembayaran via WhatsApp",
    "pay.step_1": "1. Buka aplikasi M-Banking atau E-Wallet",
    "pay.step_2": "2. Scan atau upload QRIS yang telah diunduh",
    "pay.step_3": "3. Masukkan nominal & konfirmasi transfer",
    "pay.step_4": "4. Kirim bukti struk ke WhatsApp untuk verifikasi",

    // Calculator Page
    "calc.badge": "Kalkulator Estimasi Proyek",
    "calc.title": "Hitung Biaya & Buat Brief Instan",
    "calc.desc": "Pilih pilar layanan, sesuaikan deliverables, tentukan target durasi, dan dapatkan estimasi biaya transparan dalam hitungan detik.",
    "calc.category_label": "1. Pilih Kategori Proyek",
    "calc.addons_label": "2. Pilih Tambahan Deliverables",
    "calc.speed_label": "3. Kecepatan Pengerjaan",
    "calc.speed_normal": "Standar (Waktu Normal)",
    "calc.speed_express": "Prioritas Express (+30%)",
    "calc.info_label": "4. Data Kontak Anda",
    "calc.name": "Nama Lengkap",
    "calc.company": "Nama Perusahaan / Brand",
    "calc.notes": "Catatan Brief / Kebutuhan Khusus",
    "calc.summary": "Ringkasan Estimasi",
    "calc.total": "Estimasi Total",
    "calc.send_brief": "Kirim Brief ke WhatsApp"
  },
  ms: {
    // Nav
    "nav.home": "Laman Utama",
    "nav.services": "Pakej & Perkhidmatan",
    "nav.services_catalog": "Katalog Perkhidmatan & Testimoni",
    "nav.services_pricing": "Pakej Perkhidmatan & Harga",
    "nav.services_desc": "Katalog identiti jenama & manipulasi imej komersial",
    "nav.payment": "Pembayaran & Sokongan",
    "nav.payment_desc": "Imbas QRIS rasmi untuk pembayaran projek atau penghargaan pencipta",
    "nav.portal": "Jejaki Kemajuan Projek",
    "nav.portal_desc": "Semak fasa reka bentuk, hantar semakan & muat turun draf melalui Kod Akses",
    "nav.testimonials": "Testimoni Klien",
    "nav.testimonials_desc": "Ulasan kepuasan, penarafan bintang & maklum balas projek studio",
    "nav.calculator": "Kalkulator Anggaran Projek",
    "nav.calculator_desc": "Kira anggaran kos & bina taklimat segera secara dalam talian",
    "nav.team": "Pasukan Studio",
    "nav.help": "Pusat Bantuan",
    "nav.contact": "Hubungi Kami",
    "nav.admin": "Pentadbir",
    "nav.switch_lang": "Bahasa",

    // Hero / StudioTopSection
    "hero.badge": "Studio Reka Bentuk Kreatif",
    "hero.tagline": "Not the same, if you compare",
    "hero.sub_tagline": "Seribu penyelesaian dalam satu komunikasi.",
    "hero.cta_pricing": "Lihat Pakej & Harga",
    "hero.cta_project": "Mulakan Projek Bersama Studio",
    "hero.cta_portfolio": "Lihat Portfolio Hasil Kerja",
    "hero.stat_1": "Kempen Reka Bentuk Berjaya",
    "hero.stat_2": "Kadar Kepuasan Klien",
    "hero.stat_3": "Jangkauan Media Sosial",
    "hero.stat_4": "Penilaian Perkongsian Klien",
    
    // Founder / Mystery Section
    "founder.badge": "Di Sebalik Tabir Studio",
    "founder.title_prefix": "Di Sebalik Studio Terbaik, Ada ",
    "founder.title_highlight": "Pasukan yang Hebat",
    "founder.desc_1": "Di sebalik setiap karya visual berkarakter, identiti jenama berprestij, dan video gerakan yang memukau, berdiri pasukan pencipta berdedikasi tinggi yang merancang strategi di sebalik tabir.",
    "founder.desc_2": "Diterajui secara langsung oleh Pengarah Kreatif dengan sokongan bakat UnForeSeen Studio, menggabungkan psikologi visual dengan piawaian pelaksanaan bertaraf dunia.",
    "founder.cta_team": "Kenali Seluruh Pasukan Studio →",
    "founder.verified": "Profil Pasukan & UnForeSeen Studio",
    "founder.stamp": "Tokoh Kunci Studio",

    // Marquee
    "marquee.1": "Identiti Jenama",
    "marquee.2": "Suntingan Komersial",
    "marquee.3": "Reka Bentuk Wireframe",
    "marquee.4": "Reel Gerakan",
    "marquee.5": "Kempen Media Sosial",
    "marquee.6": "Pembungkusan & Label",

    // Client Logos
    "clients.title": "Jenama & Klien Dipercayai",

    // Portfolio
    "portfolio.badge": "Koleksi Projek Pilihan",
    "portfolio.title_1": "FEATURED",
    "portfolio.title_2": "PROJECTS",
    "portfolio.desc": "Meneroka karya terpilih UnForeSeen Studio merangkumi Reka Bentuk Grafik, Grafik Gerakan, dan Suntingan Komersial.",
    "portfolio.view_details": "Lihat Butiran Projek",
    "portfolio.count_text": "Memaparkan {count} Projek Terbaik dalam kategori",
    "portfolio.items_count": "{count} Projek",
    "portfolio.slide_prev": "Leret Kiri",
    "portfolio.slide_next": "Leret Kanan",
    "portfolio.empty_category": "Karya terbaharu dalam kategori ini akan hadir tidak lama lagi.",
    "portfolio.modal_close": "Tutup",
    "portfolio.gallery": "Galeri Foto",
    "portfolio.photo_count": "Foto {current} / {total}",
    "portfolio.view_live": "Lihat Siaran Langsung / Behance",
    "portfolio.order_similar": "Tempah Reka Bentuk Serupa",

    // Categories
    "cat.all": "Semua",
    "cat.graphic_design": "Reka Bentuk Grafik",
    "cat.motion_graphics": "Grafik Gerakan",
    "cat.commercial_editing": "Suntingan Komersial",
    "cat.brand_identity": "Identiti Jenama",
    "cat.visual_event": "Acara Visual",
    "cat.illustration_print": "Ilustrasi & Cetakan",
    "cat.wireframe_design": "Reka Bentuk Wireframe",

    // Page Previews
    "previews.badge": "Ekosistem Reka Bentuk & Navigasi",
    "previews.title": "Terokai Halaman Utama",
    "previews.desc": "Akses pantas ke katalog perkhidmatan bersepadu, ulasan kepuasan klien, pasukan studio, dan panduan studio.",
    "previews.services_title": "Pakej & Perkhidmatan",
    "previews.services_sub": "4 Tunjang Utama Studio",
    "previews.services_desc": "Pilihan pakej fleksibel bersepadu: Identiti Jenama, Wireframe, Video Gerakan, dan kempen komersial.",
    "previews.services_cta": "Lihat Pakej & Harga",
    "previews.testi_title": "Testimoni Klien",
    "previews.testi_sub": "Ulasan Jenama",
    "previews.testi_desc": "Kadar kepuasan ★ 5.0 daripada rakan niaga, jenama gaya hidup & perusahaan berpuas hati.",
    "previews.testi_cta": "Buka Testimoni Klien",
    "previews.team_title": "Pasukan Studio",
    "previews.team_sub": "Kepimpinan Kreatif",
    "previews.team_desc": "Ketahui pasukan kreatif yang dipimpin langsung Pengasas ALIF H bersama pakar strategi visual.",
    "previews.team_cta": "Kenali Pasukan Studio",
    "previews.help_title": "Pusat Bantuan",
    "previews.help_sub": "Aliran Kerja & Polisi",
    "previews.help_desc": "Maklumat lengkap mengenai deposit 50%, jaminan semakan, hak cipta komersial 100%, dan fail resolusi tinggi.",
    "previews.help_cta": "Buka Pusat Bantuan",
    "previews.banner_title": "Kenali Tokoh & Pasukan Kreatif di Sebalik UnForeSeen Studio",
    "previews.banner_desc": "Profil profesional pereka grafik, pakar strategi visual, artis manipulasi digital, dan pereka identiti jenama.",
    "previews.banner_cta": "Kenali Pasukan Studio",

    // Contact CTA
    "contact.badge": "Hubungi Kami",
    "contact.title_1": "Bersedia Merealisasikan",
    "contact.title_highlight": "Projek Reka Bentuk",
    "contact.title_2": "Anda?",
    "contact.desc": "Mempunyai idea jenama baharu, memerlukan reka bentuk wireframe, atau ingin visual media sosial berimpak tinggi? Bincangkan keperluan anda bersama kami hari ini.",
    "contact.chat_wa": "Sembang via WhatsApp",
    "contact.box_title": "Konsultasi Reka Bentuk Praktikal",
    "contact.p1_title": "Maklum Balas Pantas & Terbuka",
    "contact.p1_desc": "Perbincangan projek secara langsung melalui WhatsApp tanpa kerenah birokrasi.",
    "contact.p2_title": "Kualiti & Ketulenan Terjamin",
    "contact.p2_desc": "Aset vektor tulen, tipografi terpilih, dan susun atur sedia untuk skala perniagaan anda.",
    "contact.p3_title": "Konsultasi Awal Percuma",
    "contact.p3_desc": "Dapatkan hala tuju visual dan cadangan pakej yang paling bersesuaian tanpa bayaran.",
    "contact.box_cta": "Mulakan Konsultasi Percuma",

    // Footer
    "footer.tagline": "Studio Kreatif & Reka Bentuk Visual yang membantu jenama menyerlah melalui visual berimpak tinggi.",
    "footer.nav_title": "Navigasi Studio",
    "footer.social_title": "Media Sosial",
    "footer.copyright": "© 2026 UnForeSeen Studio. Dibina dengan sepenuh hati.",
    "footer.back_to_top": "Kembali ke Atas",

    // Common
    "common.back_home": "Kembali ke Laman Utama",
    "common.loading": "Memuatkan Pengalaman Studio...",
    "common.read_more": "Baca Selanjutnya",
    "common.send": "Hantar Mesej",
    "common.save": "Simpan Perubahan",
    "common.close": "Tutup",

    // Team Page
    "team.badge": "Pasukan & Bakat Studio",
    "team.title": "Kolektif Kreatif di Sebalik",
    "team.desc": "Diterajui secara langsung oleh ALIF H bersama bakat multidisiplin yang berdedikasi dalam identiti jenama, manipulasi imej, dan pembungkusan produk bertaraf antarabangsa.",
    "team.core_talents": "3 Bakat Utama Studio",
    "team.culture_badge": "Prinsip & Budaya Kerja Pasukan",
    "team.culture_title": "Piawaian Profesional Tanpa Kompromi",
    "team.culture_desc": "Kami percaya visual bernilai tinggi terhasil daripada kerjasama berfokus, kemahiran teknikal mendalam, dan ketepatan masa.",
    "team.culture_1_title": "Vektor Tulen & Ketepatan Tinggi",
    "team.culture_1_desc": "Setiap susun atur direka secara khusus tanpa menggunakan templat generik.",
    "team.culture_2_title": "Artis Manipulasi Digital",
    "team.culture_2_desc": "Gubahan visual manipulasi dan retouching berdefinisi tinggi mengikut piawaian global.",
    "team.cta_title": "Bersedia Bekerjasama dengan Pasukan Kami?",
    "team.cta_desc": "Hubungi kami untuk berbincang mengenai ringkasan projek, keperluan manipulasi imej, atau identiti jenama anda.",

    // Testimonials Page
    "testi.badge": "Ulasan Klien Disahkan",
    "testi.title": "Apa Kata Klien Mengenai",
    "testi.desc": "Kisah sebenar dan pengalaman kerjasama daripada rakan niaga dan perusahaan yang mempercayai UnForeSeen Studio.",
    "testi.featured": "Ulasan Pilihan",
    "testi.all_reviews": "Semua Testimoni Klien",
    "testi.satisfaction": "Skor Kepuasan",
    "testi.cta_title": "Bersedia untuk Visual Berkualiti Tinggi?",
    "testi.cta_desc": "Sertai puluhan jenama yang telah melonjakkan daya tarikan visual mereka.",

    // Help Page
    "help.badge": "Pusat Bantuan & Polisi Studio",
    "help.title": "Ada Apa-apa Yang Boleh Kami Bantu?",
    "help.desc": "Dapatkan jawapan pantas tentang kerjasama reka bentuk, terma pembayaran, semakan, dan hak cipta komersial.",
    "help.search_placeholder": "Cari topik (cth: semakan, pembayaran, hak cipta, fail)...",
    "help.all_faqs": "Soalan Lazim",
    "help.contact_support": "Masih ada pertanyaan? Hubungi pasukan kami bila-bila masa.",

    // Payment Page
    "pay.badge": "PEMBAYARAN RASMI & SOKONGAN APRESIASI",
    "pay.title": "Pusat Pembayaran & Sokongan QRIS",
    "pay.subtitle": "Imbas kod QRIS rasmi di bawah menggunakan aplikasi Perbankan Mudah Alih atau E-Wallet pilihan anda.",
    "pay.supported": "Menyokong perbankan dan e-wallet yang serasi dengan standard QRIS antarabangsa.",
    "pay.download": "Muat Turun Imej QRIS",
    "pay.confirm_wa": "Sahkan Pembayaran melalui WhatsApp",
    "pay.step_1": "1. Buka aplikasi Perbankan atau E-Wallet",
    "pay.step_2": "2. Imbas atau muat naik kod QRIS yang dimuat turun",
    "pay.step_3": "3. Masukkan jumlah & sahkan transaksi",
    "pay.step_4": "4. Hantar resit ke WhatsApp untuk pengesahan",

    // Calculator Page
    "calc.badge": "Kalkulator Anggaran Projek",
    "calc.title": "Kira Kos & Bina Taklimat Segera",
    "calc.desc": "Pilih teras perkhidmatan, sesuaikan keperluan, tetapkan tempoh masa, dan peroleh anggaran kos telus dalam beberapa saat.",
    "calc.category_label": "1. Pilih Kategori Projek",
    "calc.addons_label": "2. Pilih Keperluan Tambahan",
    "calc.speed_label": "3. Kelajuan Penyiapan",
    "calc.speed_normal": "Standard (Masa Biasa)",
    "calc.speed_express": "Keutamaan Ekspres (+30%)",
    "calc.info_label": "4. Butiran Hubungan Anda",
    "calc.name": "Nama Penuh",
    "calc.company": "Nama Syarikat / Jenama",
    "calc.notes": "Nota Taklimat / Keperluan Khas",
    "calc.summary": "Ringkasan Anggaran",
    "calc.total": "Jumlah Anggaran",
    "calc.send_brief": "Hantar Taklimat ke WhatsApp"
  }
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  // User requested default is English ('en')
  const [language, setLanguageState] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ALIF-language");
      if (saved && (saved === "en" || saved === "id" || saved === "ms")) {
        return saved;
      }
    }
    return "en"; // Default: English!
  });

  const setLanguage = (lang) => {
    if (lang === "en" || lang === "id" || lang === "ms") {
      setLanguageState(lang);
      if (typeof window !== "undefined") {
        localStorage.setItem("ALIF-language", lang);
      }
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key, fallback = "") => {
    const langDict = translations[language] || translations.en;
    if (langDict && langDict[key] !== undefined) {
      return langDict[key];
    }
    // Fallback to English if missing in target
    if (translations.en && translations.en[key] !== undefined) {
      return translations.en[key];
    }
    return fallback || key;
  };

  const translateCategory = (cat) => {
    if (!cat) return "";
    const lower = cat.toLowerCase().trim();
    if (lower === "semua" || lower === "all") return t("cat.all", "All");
    if (lower.includes("design grafis") || lower.includes("graphic design")) return t("cat.graphic_design", "Graphic Design");
    if (lower.includes("motion")) return t("cat.motion_graphics", "Motion Graphics");
    if (lower.includes("editing komersil") || lower.includes("commercial editing")) return t("cat.commercial_editing", "Commercial Editing");
    if (lower.includes("brand identity") || lower.includes("identitas brand")) return t("cat.brand_identity", "Brand Identity");
    if (lower.includes("visual event") || lower.includes("event")) return t("cat.visual_event", "Visual Event");
    if (lower.includes("illustration") || lower.includes("print")) return t("cat.illustration_print", "Illustration & Print");
    if (lower.includes("wireframe")) return t("cat.wireframe_design", "Wireframe Design");
    return cat;
  };

  const currentLangObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        translateCategory,
        currentLangObj,
        LANGUAGES
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    // Provide a safe default fallback if accessed outside provider
    return {
      language: "en",
      setLanguage: () => {},
      t: (k, fb) => fb || k,
      translateCategory: (c) => c,
      currentLangObj: LANGUAGES[0],
      LANGUAGES
    };
  }
  return context;
};
