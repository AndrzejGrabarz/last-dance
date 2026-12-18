"use client";

import { useEffect, useRef } from "react";
import styles from "./harness.module.css";

function setupFilm(film: HTMLElement) {
  const panel = film.closest<HTMLElement>("[popover]")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = film.querySelector("button")!;
  const replay = film.querySelectorAll("button")[1];
  const progress = film.querySelector("i")!;
  const scenes = Array.from(film.querySelectorAll<HTMLElement>("[data-scene]"));
  const frames = Array.from(film.querySelectorAll<SVGElement>("[data-at]"), node => ({
    node, start: Number(node.dataset.at), end: Number(node.dataset.until || 21),
    duration: Number(node.dataset.duration || .55),
    draw: node.hasAttribute("pathLength"),
    from: node.dataset.from?.split(" ").map(Number)
  }));
  const stops = [4.5, 10.5, 13.6, 20];
  let elapsed = 0;
  let playing = false;
  let frame = 0;
  let last = 0;
  let scene = -1;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));

  function render(time: number) {
    elapsed = time;
    const index = time < 5 ? 0 : time < 11 ? 1 : time < 16 ? 2 : 3;
    if (scene !== index) {
      scenes.forEach(node => { node.hidden = Number(node.dataset.scene) !== Math.min(index, node.tagName === "B" ? 2 : 3); });
      scene = index;
    }
    progress.style.transform = "scaleX(" + time / 20 + ")";
    for (const { node, start, end, duration, draw, from } of frames) {
      const t = clamp((time - start) / duration);
      const fade = clamp((end - time) / .3);
      node.style.opacity = String(Math.min(draw ? Number(t > 0) : clamp(t * 2), fade));
      if (draw) node.style.strokeDashoffset = String(1 - t);
      if (from) {
        const distance = (1 - t) ** 3;
        node.setAttribute("transform", "translate(" + from[0] * distance + " " + from[1] * distance + ")");
      }
    }
  }

  function tick(now: number) {
    render(Math.min(20, elapsed + Math.max(0, now - last) / 1000));
    last = now;
    if (elapsed < 20) frame = requestAnimationFrame(tick);
    else play(false);
  }

  function play(run: boolean) {
    cancelAnimationFrame(frame);
    playing = run;
    replay.hidden = elapsed === 20;
    toggle.textContent = elapsed === 20 ? "Odtwórz" : motion.matches ? "Dalej" : run ? "Pauza" : "Wznów";
    if (run) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function reset() {
    render(motion.matches ? stops[0] : 0);
    play(panel.matches(":popover-open") && !motion.matches);
  }

  function changePlayback() {
    if (elapsed === 20) reset();
    else if (motion.matches) {
      render(stops[scene + 1]);
      play(false);
    } else play(!playing);
  }

  film.dataset.ready = "";
  panel.addEventListener("toggle", reset);
  motion.addEventListener("change", reset);
  toggle.addEventListener("click", changePlayback);
  replay.addEventListener("click", reset);
  reset();
  return () => {
    cancelAnimationFrame(frame);
    panel.removeEventListener("toggle", reset);
    motion.removeEventListener("change", reset);
    toggle.removeEventListener("click", changePlayback);
    replay.removeEventListener("click", reset);
  };
}

export default function Campaign() {
  const film = useRef<HTMLElement>(null);
  useEffect(() => setupFilm(film.current!), []);
  return (
    <figure className={styles.example} ref={film} data-film="">
      <div aria-live="polite">
        <b data-scene="0">01 · Zwykły prompt</b>
        <b data-scene="1" hidden>02 · Prompt engineering</b>
        <b data-scene="2" hidden>03 · Context engineering</b>
      </div>
      <svg viewBox="0 0 360 254" aria-hidden="true" fill="#243342" textAnchor="middle">
        <g data-at="0" data-from="-20 -36">
          <g transform="rotate(-1 180 42)">
            <path d="M37 18L324 15L325 79L38 81Z" fill="#efe9d9"/>
            <path d="M34 14L321 12L322 75L35 77Z" fill="#fff0b6" stroke="#614932"/>
            <path d="M146 5L211 6L209 20L144 19Z" fill="#e1b599" opacity=".8"/>
            <text data-at=".5" data-until="5" x="180" y="54" fontSize="24">Oceń kampanię</text>
            <g data-at="4.95" data-from="18 0" fontSize="19">
              <text x="179" y="41">Porównaj CPA z celem</text>
              <text x="179" y="65">i podaj różnicę w zł</text>
              <path data-at="5.9" data-until="11" pathLength="1" stroke="#cf6237" d="M157 45Q208 43 275 45"/>
              <path data-at="6.6" data-until="11" pathLength="1" stroke="#cf6237" d="M161 70L267 69"/>
            </g>
          </g>
        </g>

        <g data-at=".9" data-until="11">
          <path data-at="1" pathLength="1" d="M129 88Q60 89 53 131M44 117L53 132L65 119" stroke="#253749"/>
          <g data-at="1.45" data-from="0 22" stroke="#243342" strokeWidth="2.4" fill="none">
            <path d="M54 162V149M17 183H10V201H17M92 183H99V201H92"/>
            <circle cx="54" cy="147" r="5" fill="#ffa27c"/>
            <path d="M16 175Q16 162 29 162L79 161Q93 161 93 175L92 204Q92 217 79 218L29 219Q16 219 16 206Z" fill="#c8e8f8"/>
            <path d="M34 181v7M74 181v7M45 202Q54 197 63 202" strokeLinecap="round" strokeWidth="5"/>
          </g>
          <g data-at="1.9" data-from="26 0" fontSize="20">
            <path d="M119 143Q118 130 133 129L332 126Q346 126 345 143L347 206Q347 221 333 220L133 224Q118 224 118 209L119 193L100 180L119 178Z" fill="#f1e4ff" stroke="#483455" strokeWidth="1.6"/>
            <g data-at="2.2" data-until="5">
              <text x="232" y="168">Co mam ocenić?</text>
              <text x="232" y="198">Zasięg czy koszt?</text>
            </g>
            <g data-at="6.9">
              <text x="232" y="167">Ile wynosi CPA?</text>
              <text x="232" y="198">Jaki był cel?</text>
              <path data-at="7.9" pathLength="1" stroke="#995dbe" d="M258 173l45 -2M237 205l39 -2"/>
            </g>
            <g data-at="5" data-until="6.9">
              {[212,232,252].map((x,i) => <circle key={x} cx={x} cy="176" r="4" data-at={5 + i * .45}/>)}
            </g>
          </g>
        </g>

        <g data-at="11" fontSize="17">
          <g data-at="11" data-from="-36 0">
            <path d="M12 92L166 96L164 175L10 172Z" fill="#cdeafa" stroke="#265372"/>
            <text x="88" y="115">Raport</text>
            <path data-at="12.25" pathLength="1" stroke="#88cdfb" strokeWidth="17" d="M36 131L138 130"/>
            <text x="88" y="137" fontSize="20">CPA 48 zł</text>
            <text x="88" y="162" fill="#465766">Zasięg 12 tys.</text>
          </g>
          <g data-at="11.5" data-from="36 0">
            <path d="M192 96L347 91L351 172L194 175Z" fill="#ffddcf" stroke="#8a493b"/>
            <text x="270" y="115">Brief</text>
            <path data-at="13" pathLength="1" stroke="#ffac94" strokeWidth="17" d="M222 131L313 130"/>
            <text x="270" y="137" fontSize="20">Cel 40 zł</text>
            <text x="270" y="162" fill="#644e48">Format 9×16</text>
          </g>
          <path data-at="13.7" pathLength="1" stroke="#265372" d="M46 180Q41 197 69 208M55 209L70 209L64 194"/>
          <path data-at="14.1" pathLength="1" stroke="#8a493b" d="M267 181Q249 197 181 207M193 196L179 207L195 212"/>
          <g fontSize="24">
            <text x="65" y="236" fill="#194e77" data-at="14.1" data-from="23 -99" data-duration="1.2">48 zł</text>
            <text x="117" y="236" data-at="14.7">−</text>
            <text x="170" y="236" fill="#913c28" data-at="14.65" data-from="100 -99" data-duration="1.2">40 zł</text>
            <g data-at="15.7">
              <text x="222" y="236">=</text>
              <text x="275" y="236">8 zł</text>
              <path data-at="16.2" pathLength="1" stroke="#228355" d="M298 211C235 194 228 247 268 247C321 249 320 206 278 205"/>
            </g>
          </g>
        </g>
      </svg>
      <figcaption aria-live="polite">
        <span data-scene="0">„Oceń kampanię”. Skąd AI ma wiedzieć, co jest dla mnie ważne?</span>
        <span data-scene="1" hidden>Proszę o porównanie kosztu pozyskania (CPA) z celem. AI wciąż brakuje obu kwot.</span>
        <span data-scene="2" hidden>Podaję CPA z raportu i cel z briefu. Zasięg i format reklamy pomijam.</span>
        <span data-scene="3" hidden>CPA wynosi 48 zł. To o 8 zł więcej niż zakładane 40 zł.</span>
      </figcaption>
      <div data-track=""><i /></div>
      <div data-controls="">
        <button type="button">Pauza</button>
        <button type="button">Powtórz</button>
      </div>
    </figure>
  );
}
