'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './scene.module.css';

const config = {
  lake: '/assets/forest/forest-shore.webp', trees: '/assets/forest/pines.webp',
  desktopDistance: 0.5, mobileDistance: 0.25, mobileWidth: 700,
  nearTravel: 92, midTravel: 63, titleStart: 0.6, scrub: 0.2,
  visitKey: 'last-dance.las.open.v2',
};
if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Scene() {
  const section = useRef<HTMLElement>(null);
  const completed = useRef(false);
  useGSAP(() => {
    const scene = section.current!;
    const media = gsap.matchMedia();
    media.add({
      mobile: '(max-width: ' + config.mobileWidth + 'px)',
      reduced: '(prefers-reduced-motion: reduce)', always: 'all',
    }, context => {
      const { mobile, reduced } = context.conditions!;
      try { completed.current ||= sessionStorage.getItem(config.visitKey) === '1'; } catch {}
      if (completed.current || reduced) return;
      const title = scene.querySelector('h1');
      const layers = scene.querySelectorAll<HTMLElement>('[data-plan]');
      const timeline = gsap.timeline({ paused: true });
      // Stan bazowy CSS to otwarty kadr, również przed uruchomieniem JavaScriptu.
      layers.forEach(layer => {
        const near = layer.dataset.plan === 'near';
        if (!near && mobile) return;
        const direction = layer.dataset.side === 'left' ? -1 : 1;
        timeline.fromTo(layer, { x: 0, xPercent: 0 }, {
          xPercent: direction * (near ? config.nearTravel : config.midTravel),
          duration: 1, ease: 'power2.inOut',
        }, 0);
      });
      timeline.fromTo(title, { opacity: 0 }, { opacity: 1, duration: 1-config.titleStart }, config.titleStart);
      ScrollTrigger.create({
        trigger: scene, start: 'top top', pin: true, animation: timeline,
        end: () => '+=' + Math.round(scene.clientHeight * (mobile ? config.mobileDistance : config.desktopDistance)),
        scrub: config.scrub, invalidateOnRefresh: true,
        onLeave(trigger) {
          completed.current = true;
          try { sessionStorage.setItem(config.visitKey, '1'); } catch {}
          // Po odpięciu zachowujemy pozycję treści pod kadrem.
          const position = window.scrollY - (trigger.end - trigger.start);
          trigger.kill(true, true);
          timeline.progress(1);
          window.scrollTo({ top: Math.max(0, position), behavior: 'instant' });
        },
      });
    });
    return () => media.revert();
  }, { scope: section });
  return <section ref={section} className={styles.scene} aria-labelledby="las-title">
    <img className={styles.lake} src={config.lake} fetchPriority="high" alt="" />
    <div className={styles.mist} />
    <h1 id="las-title">Last Dance</h1>
    {['mid','near'].map(plan => ['left','right'].map(side =>
      <div key={plan+side} className={styles.layer} data-plan={plan} data-side={side}>
        <img src={config.trees} alt="" />
      </div>))}
    <a className={styles.back} href="/">← Last Dance</a>
  </section>;
}
