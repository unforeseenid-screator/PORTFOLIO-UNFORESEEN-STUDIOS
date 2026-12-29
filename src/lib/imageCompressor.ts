/**
 * HTML5 Canvas Image Compressor & WebP Converter Utility
 * Mengompresi dan mengonversi gambar ke format WebP secara otomatis di sisi klien (browser)
 * sebelum dikirim / di-upload ke server backend.
 */

export interface CompressionOptions {
  /**
   * Kualitas kompresi WebP antara 0.1 sampai 1.0 (Default: 0.85)
   */
  quality?: number;
  /**
   * Lebar maksimum dalam pixel (Default: 2560)
   */
  maxWidth?: number;
  /**
   * Tinggi maksimum dalam pixel (Default: 2560)
   */
  maxHeight?: number;
  /**
   * Apakah memaksa konversi ke WebP meskipun ukuran awal lebih kecil (Default: true)
   */
  forceWebP?: boolean;
}

/**
 * Memeriksa apakah browser mendukung konversi canvas ke format image/webp
 */
export function isWebPSupported(): boolean {
  if (typeof document === "undefined") return false;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0;
}

/**
 * Mengompres satu file gambar menggunakan HTML5 Canvas menjadi format WebP
 * 
 * @param file File gambar asli (JPG, PNG, WebP, dsb.)
 * @param options Opsi kompresi (quality, maxWidth, maxHeight, dsb.)
 * @returns Promise<File> File gambar terkompresi dengan format WebP
 */
export async function compressImageToWebP(
  file: File,
  options: CompressionOptions = {}
): Promise<File> {
  const {
    quality = 0.85,
    maxWidth = 2560,
    maxHeight = 2560,
    forceWebP = true,
  } = options;

  // Lewati jika bukan file bertipe gambar (misal video, pdf, atau SVG yang sudah vector)
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.type === "image/gif") {
    return file;
  }

  // Jika WebP tidak didukung oleh browser, kembalikan file asli
  if (!isWebPSupported()) {
    return file;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        try {
          let { width, height } = img;

          // Hitung rasio resolusi agar tetap proporsional
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          // Buat elemen HTML5 Canvas
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d", { alpha: true });
          if (!ctx) {
            return resolve(file);
          }

          // Konfigurasi smoothing berkualitas tinggi
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";

          // Gambar ulang citra ke atas canvas
          ctx.drawImage(img, 0, 0, width, height);

          // Ekspor canvas ke Blob berformat image/webp
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                return resolve(file);
              }

              // Jika hasil kompresi lebih besar dan forceWebP = false, pakai file asli
              if (!forceWebP && blob.size >= file.size) {
                return resolve(file);
              }

              // Ubah nama file menjadi ekstensi .webp
              const originalName = file.name;
              const baseName = originalName.substring(0, originalName.lastIndexOf(".")) || originalName;
              const newFileName = `${baseName}.webp`;

              const compressedFile = new File([blob], newFileName, {
                type: "image/webp",
                lastModified: Date.now(),
              });

              resolve(compressedFile);
            },
            "image/webp",
            quality
          );
        } catch (err) {
          console.warn("Canvas compression failed, fallback to original file:", err);
          resolve(file);
        }
      };

      img.onerror = () => {
        resolve(file);
      };

      if (e.target?.result) {
        img.src = e.target.result as string;
      } else {
        resolve(file);
      }
    };

    reader.onerror = () => {
      resolve(file);
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Mengompres kumpulan file gambar (FileList atau File[]) secara batch ke format WebP
 * 
 * @param files Kumpulan file gambar
 * @param options Opsi kompresi
 * @returns Promise<File[]> Kumpulan file yang telah dikompres
 */
export async function compressMultipleImagesToWebP(
  files: FileList | File[],
  options: CompressionOptions = {}
): Promise<File[]> {
  const fileArray = Array.from(files);
  const compressedPromises = fileArray.map((file) => compressImageToWebP(file, options));
  return Promise.all(compressedPromises);
}

export default compressImageToWebP;
