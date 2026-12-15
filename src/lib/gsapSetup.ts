import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
gsap.config({ nullTargetWarn: false });

CustomEase.create('InOut', '0.76, 0, 0.24, 1');
CustomEase.create('Out', '0.25, 1, 0.5, 1');
CustomEase.create('In', '0.5, 0, 0.75, 0');

export const BP = 992;
export const durS = 0.4;
export const durL = 1.2;
export const stagger = 0.1;
export const delayReveal = 0.2;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export { gsap, ScrollTrigger, CustomEase, SplitText };
