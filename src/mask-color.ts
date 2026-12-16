function scaleChannel(mask: number, fallback = 0) {
  if (mask === 0) return () => fallback;

  return (pixel: number) => {
    const sample = (pixel & mask) >>> 0;
    return Math.round((sample * 255) / mask);
  };
}

export default function maskColor(
  maskRed: number,
  maskGreen: number,
  maskBlue: number,
  maskAlpha: number,
) {
  return {
    shiftRed: scaleChannel(maskRed),
    shiftGreen: scaleChannel(maskGreen),
    shiftBlue: scaleChannel(maskBlue),
    shiftAlpha: scaleChannel(maskAlpha, 255),
  };
}
