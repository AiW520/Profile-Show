import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export function initGSAP() {
  if (typeof window === 'undefined') return;
  try {
    gsap.registerPlugin(ScrollTrigger);
  } catch (e) {
    const gsapLib = require('gsap');
    const ScrollTrig = require('gsap/ScrollTrigger').ScrollTrigger;
    gsapLib.registerPlugin(ScrollTrig);
  }
}
