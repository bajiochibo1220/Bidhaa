export const MOTION_PRESETS = Object.freeze([
  'fadeIn',
  'slideUp',
  'slideDown',
  'slideLeft',
  'slideRight',
  'scaleIn',
  'stagger',
  'hover',
  'tap',
  'pageTransition',
] as const);

export type MotionPreset = (typeof MOTION_PRESETS)[number];

export function getMotionDuration(preset: MotionPreset): number {
  if (preset === 'hover' || preset === 'tap') return 150;
  if (preset === 'stagger') return 350;
  return 250;
}
