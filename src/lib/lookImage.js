// Builds a JPEG of the generated outfit with the "AI-generated" mention burned into the image.
export async function makeLookFile(url, label) {
  const blob = await (await fetch(url)).blob();
  const image = await createImageBitmap(blob);
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);

  const size = Math.max(14, Math.round(image.width * 0.03));
  ctx.font = `600 ${size}px sans-serif`;
  const width = ctx.measureText(label).width + size * 1.4;
  const x = image.width - width - size;
  const y = image.height - size * 3;
  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.fillRect(x, y, width, size * 2);
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + size * 0.7, y + size);

  const output = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
  return new File([output], 'styleme-look.jpg', { type: 'image/jpeg' });
}

export function downloadFile(file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}