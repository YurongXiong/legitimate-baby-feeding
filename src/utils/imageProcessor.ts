
export interface StitchOptions {
  image: HTMLImageElement;
  splitY: number; // The Y coordinate where the subtitle area starts
  texts: string[];
  style?: {
    fontSize?: number;
    color?: string;
    strokeColor?: string;
    strokeWidth?: number;
    fontFamily?: string;
  };
}

export const generateStitchedImage = (options: StitchOptions): string => {
  const { image, splitY, texts, style } = options;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const width = image.width;
  const imageHeight = image.height;
  const sliceHeight = imageHeight - splitY;
  
  // Validate sliceHeight
  if (sliceHeight <= 0) {
    return image.src;
  }

  // Calculate total height
  // If no texts or 1 text, just the original image height (or maybe we still want to show the image?)
  // PRD says: "Input 3 lines -> 1 full image + 2 strips"
  // So if texts.length <= 1, output height is imageHeight.
  // If texts.length > 1, output height = imageHeight + sliceHeight * (texts.length - 1)
  const totalLines = Math.max(1, texts.length);
  const totalHeight = imageHeight + sliceHeight * (totalLines - 1);

  canvas.width = width;
  canvas.height = totalHeight;

  // Draw the main image (Top part + First subtitle area)
  ctx.drawImage(image, 0, 0);

  // Draw subsequent slices
  for (let i = 1; i < texts.length; i++) {
    const destY = imageHeight + sliceHeight * (i - 1);
    // Draw the bottom slice of the original image
    ctx.drawImage(
      image,
      0, splitY, width, sliceHeight, // Source: bottom part
      0, destY, width, sliceHeight   // Dest: stacked below
    );
  }

  // Configure text style
  const fontSize = style?.fontSize || Math.floor(sliceHeight * 0.4); // Default to 40% of slice height
  const fontFamily = style?.fontFamily || 'Arial, sans-serif';
  const color = style?.color || '#ffffff';
  const strokeColor = style?.strokeColor || '#000000';
  const strokeWidth = style?.strokeWidth || Math.max(2, fontSize / 15);

  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = strokeWidth;

  // Draw texts
  texts.forEach((text, index) => {
    if (!text) return; // Skip empty text (just background)

    let y: number;
    if (index === 0) {
      // First line is on the original image, centered in the subtitle area
      y = splitY + sliceHeight / 2;
    } else {
      // Subsequent lines
      const sliceTop = imageHeight + sliceHeight * (index - 1);
      y = sliceTop + sliceHeight / 2;
    }

    // Handle text fitting (simple scale down)
    let currentFontSize = fontSize;
    ctx.font = `${currentFontSize}px ${fontFamily}`;
    let textWidth = ctx.measureText(text).width;
    const maxWidth = width * 0.9; // 90% of width

    if (textWidth > maxWidth) {
      // Scale down
      const ratio = maxWidth / textWidth;
      currentFontSize = Math.floor(fontSize * ratio);
      ctx.font = `${currentFontSize}px ${fontFamily}`;
    }

    // Draw stroke and text
    ctx.strokeText(text, width / 2, y);
    ctx.fillText(text, width / 2, y);
  });

  return canvas.toDataURL('image/png');
};
