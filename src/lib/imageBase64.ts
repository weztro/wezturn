/**
 * Compresses an image File in the browser using Canvas and returns
 * a compact Base64 Data URL suitable for storing directly in Cloud Firestore.
 */
export async function fileToCompressedBase64(
  file: File,
  maxWidth = 1200,
  quality = 0.78
): Promise<{ dataUrl: string; size: number }> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files can be converted to Base64.");
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/webp", quality);
        const approxBytes = Math.round((dataUrl.length * 3) / 4);
        resolve({ dataUrl, size: approxBytes });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
