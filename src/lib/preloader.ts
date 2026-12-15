import { AGENTS, makeTag, dragBox, BLUEPRINT_BG } from './agentTag';
/**
 * Opening sequence: the first name scrambles in, changes letter by letter into the surname with the tagline under it,
 * then the screen turns into a blueprint and agent cursors build the hero piece by piece.
 */
export interface PreloaderOptions {
    first: string;
    second: string;
    subline: string;
    /** called just before the build, so the hero renders underneath */
    onReveal: () => void;
    /** called when everything is gone */
    onDone: () => void;
}

const T = {
    burst: 400,
    scramble: 2050,
    sub: 3250,
    /** the screen turns into a blueprint and the agents start drawing the hero */
    open: 3950,
};
/** the hero renders (still hidden) just before the agents start */
const PREP = T.open - 600;
/** the last hole is punched and the blueprint clears */
const CLEAR_AT = T.open + 1250;

const GOLD = '#D6A11F';
const FONT = "'Anton', 'Impact', sans-serif";
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';


/** Finds the hero parts by their data-build tags, or by the hero's structure when the tags are not there. */
const heroParts = () => {
    const section = document.querySelector<HTMLElement>('main section') ?? document.querySelector<HTMLElement>('section');
    const h1 = section?.querySelector<HTMLElement>('h1') ?? null;
    const tagged = (name: string) => section?.querySelector<HTMLElement>(`[data-build="${name}"]`) ?? null;
    const intro = tagged('Hero copy') ?? (h1?.parentElement as HTMLElement | null) ?? null;
    const headline = tagged('Headline') ?? section?.querySelector<HTMLElement>('.font-display.whitespace-nowrap') ?? null;
    const portrait = tagged('Portrait') ?? section?.querySelector<HTMLElement>('img') ?? null;
    // the stats column sits next to the intro in the same row
    let stats = tagged('Stats');
    if (!stats && intro) {
        const row = intro.parentElement;
        stats = row ? (Array.from(row.children).find((c) => c !== intro) as HTMLElement | undefined) ?? null : null;
    }
    return { section, h1, intro, headline, portrait, stats };
};

export const playPreloader = (root: HTMLElement, o: PreloaderOptions): (() => void) => {
    const timers: number[] = [];
    const anims: Animation[] = [];

    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const mk = (tag: string, css: Partial<CSSStyleDeclaration> | Record<string, string>, parent: HTMLElement = root) => {
        const el = document.createElement(tag);
        Object.assign(el.style, css);
        parent.appendChild(el);
        return el;
    };
    const play = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
        const a = el.animate(frames, { fill: 'both', ...opts });
        anims.push(a);
        return a;
    };

    root.textContent = '';
    const vw = window.innerWidth;
    const fontSize = Math.max(58, Math.min(vw * 0.15, 230));

    const bg = mk('div', { position: 'absolute', inset: '0', background: '#050505' });
    const stage = mk('div', {
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    });
    const word = mk(
        'div',
        {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT,
            fontSize: `${fontSize}px`,
            lineHeight: '1',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
        },
        stage
    );
    // The second word may be longer or shorter: spare slots stay hidden until the scramble needs them.
    const slots = Math.max(o.first.length, o.second.length);
    const letters = Array.from({ length: slots }, (_, i) => o.first[i] ?? '').map((ch, i) => {
        const s = mk(
            'span',
            {
                display: 'inline-block',
                color: GOLD,
            },
            word
        );
        s.textContent = ch;
        if (i >= o.first.length) s.style.display = 'none';
        return s;
    });
    const sub = mk(
        'div',
        {
            marginTop: `${Math.max(14, fontSize * 0.14)}px`,
            fontFamily: "'Inter', sans-serif",
            fontSize: `${Math.max(11, Math.min(vw * 0.0125, 17))}px`,
            fontWeight: '500',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: GOLD,
            opacity: '0',
        },
        stage
    );
    sub.textContent = o.subline;

    // ---- KAUSHAL arrives the same way BANGINWAR does later: letter by letter, left to right, flickering before it lands
    const n = o.first.length;
    const firstWord = o.first.toUpperCase();
    letters.slice(0, n).forEach((el, i) => {
        const at = T.burst + i * 115;
        el.style.opacity = '0';
        const flick = () => {
            el.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        };
        later(() => {
            el.style.opacity = '1';
            flick();
        }, at);
        later(flick, at + 70);
        later(flick, at + 140);
        later(() => {
            el.textContent = firstWord[i];
            play(el, [{ transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 240, easing: 'ease-out' });
        }, at + 210);
    });

    // ---- the word changes letter by letter, left to right, each flickering through a few letters first
    const target = o.second.toUpperCase();
    const startScramble = () => {
        letters.forEach((el, i) => {
            const at = i * 115;
            const land = () => {
                if (i >= target.length) {
                    el.style.display = 'none';
                    return;
                }
                el.textContent = target[i];
                play(el, [{ transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 240, easing: 'ease-out' });
            };
            const flick = () => {
                el.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
            };
            later(() => {
                if (i >= o.first.length && i < target.length) {
                    el.style.display = 'inline-block';
                    play(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
                }
                if (i < target.length || i < o.first.length) flick();
            }, at);
            later(flick, at + 70);
            later(flick, at + 140);
            later(land, at + 210);
        });
    };
    later(startScramble, T.scramble);

    // ---- tagline
    play(sub, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 700, delay: T.sub, easing: 'ease-out' });

    // ---- agentic build: the screen turns into a blueprint, agents drag out a box for every hero part,
    // each part appears inside its box, then the blueprint clears and the surname lands on its line
    window.scrollTo(0, 0);
    const vh = window.innerHeight;
    const header = document.querySelector<HTMLElement>('header');
    if (header) header.style.visibility = 'hidden';
    const desktop = vw >= 1024;

    if (desktop) later(o.onReveal, PREP);

    const holes: string[] = [];
    const full = `M0 0H${vw}V${vh}H0Z`;
    const punch = (x: number, y: number, w: number, h: number) => {
        holes.push(`M${x} ${y}h${w}v${h}h${-w}Z`);
        bg.style.clipPath = `path(evenodd, '${full} ${holes.join(' ')}')`;
    };

    // ---- phones and tablets keep the earlier opening: the surname flies to its line in the hero while the hero builds
    const FLY = 1200;
    const family = desktop ? null : document.querySelector<HTMLElement>('section h1 > span:nth-of-type(2)');
    if (family) family.style.visibility = 'hidden';
    if (!desktop) {
        later(o.onReveal, T.open - 1100);
        later(() => {
            const from = word.getBoundingClientRect();
            let dx = 0;
            let dy = 0;
            let s = 1;
            if (family) {
                const range = document.createRange();
                range.selectNodeContents(family);
                const to = range.getBoundingClientRect();
                const tf = getComputedStyle(family).transform;
                const lift = new DOMMatrix(tf === 'none' ? undefined : tf).m42;
                s = to.width / from.width;
                dx = to.left + to.width / 2 - (from.left + from.width / 2);
                dy = to.top - lift + to.height / 2 - (from.top + from.height / 2);
            }
            play(sub, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' });
            play(word, [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }], { duration: FLY, easing: 'cubic-bezier(0.76, 0, 0.18, 1)', fill: 'forwards' });
            letters.forEach((el) => play(el, [{ color: GOLD }, { color: '#F5F3EE' }], { duration: 600, delay: 600, easing: 'ease-in-out', fill: 'forwards' }));
            play(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 450, easing: 'ease-in-out', fill: 'forwards' });
            if (header) {
                header.style.visibility = 'visible';
                play(header, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 550, easing: 'ease-out' });
            }
        }, T.open);
        later(() => {
            if (family) family.style.visibility = 'visible';
            play(word, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
        }, T.open + FLY - 30);
        later(() => o.onDone(), T.open + FLY + 450);
    }

    if (desktop) later(() => {
        play(stage, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.96)' }], { duration: 350, easing: 'ease-in', fill: 'forwards' });
        play(bg, [{ backgroundColor: '#050505' }, { backgroundColor: BLUEPRINT_BG }], { duration: 350, easing: 'ease-out', fill: 'forwards' });

        const hp = heroParts();
        const rectOf = (el: Element | null, shrinkX = 1) => {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            const w = r.width * shrinkX;
            const x = r.left + (r.width - w) / 2;
            const left = Math.max(10, x);
            const top = Math.max(22, r.top);
            const right = Math.min(vw - 10, x + w);
            const bottom = Math.min(vh - 10, r.bottom);
            return right - left > 24 && bottom - top > 18 ? { x: left, y: top, w: right - left, h: bottom - top } : null;
        };
        type Part = { label: string; r: ReturnType<typeof rectOf>; fill: boolean };
        const parts: Part[] = [
            { label: 'section', r: { x: 10, y: 22, w: vw - 20, h: vh - 32 }, fill: false },
            { label: 'nav', r: rectOf(header), fill: true },
            { label: 'img.portrait', r: rectOf(hp.portrait, 0.42), fill: true },
            { label: 'div.intro', r: rectOf(hp.intro), fill: false },
        ];
        const stats = rectOf(hp.stats);
        if (stats) parts.push({ label: 'ul.stats', r: stats, fill: false });
        // the big headline goes last: its box covers most of the screen
        parts.push({ label: 'h1.display', r: rectOf(hp.headline), fill: true });

        // agents rush in from the edges
        const tags = AGENTS.map((a, i) => {
            const tag = makeTag(a.name, a.color);
            root.appendChild(tag);
            const sx = i % 2 ? vw + 40 : -120;
            const sy = vh * (0.2 + 0.12 * i);
            const ix = vw * (0.18 + 0.13 * i);
            const iy = vh * (0.25 + ((i * 37) % 50) / 100);
            play(tag, [{ transform: `translate(${sx}px, ${sy}px)` }, { transform: `translate(${ix}px, ${iy}px)` }], {
                duration: 420, delay: i * 40, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)', fill: 'forwards',
            });
            return { tag, x: ix, y: iy };
        });

        const boxes: HTMLElement[] = [];
        parts.forEach((p, i) => {
            if (!p.r) return;
            const { x, y, w, h } = p.r;
            const agent = tags[i % tags.length];
            const start = 450 + i * 80;
            const drag = 340;
            // the cursor goes to the top-left corner, then drags to the bottom-right while the box opens
            play(agent.tag, [
                { transform: `translate(${agent.x}px, ${agent.y}px)` },
                { transform: `translate(${x}px, ${y}px)` },
            ], { duration: 220, delay: start - 220, easing: 'ease-in-out', fill: 'forwards' });
            play(agent.tag, [
                { transform: `translate(${x}px, ${y}px)` },
                { transform: `translate(${x + w - 2}px, ${y + h - 2}px)` },
            ], { duration: drag, delay: start, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' });
            agent.x = x + w - 2;
            agent.y = y + h - 2;
            const { box, anim } = dragBox(root, x, y, w, h, p.label, start, drag);
            anims.push(anim);
            boxes.push(box);
            // the real part appears inside its box
            if (p.fill) {
                later(() => {
                    punch(x, y, w, h);
                    if (p.label === 'nav' && header) {
                        header.style.visibility = 'visible';
                        play(header, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
                    }
                }, start + drag + 60);
            }
        });

        // blueprint clears; the structure boxes go, a few agents stay to write the text
        const writers = [
            { name: 'Founder', color: '#F5C542' },
            { name: 'Bizleap', color: '#D6A11F' },
            { name: 'Growth', color: '#4ADE80' },
        ].map((a, i) => {
            const tag = makeTag(a.name, a.color);
            root.appendChild(tag);
            const x = vw * (0.3 + 0.2 * i);
            const y = vh * 0.6;
            play(tag, [{ transform: `translate(${x}px, ${vh + 40}px)`, opacity: 0 }, { transform: `translate(${x}px, ${y}px)`, opacity: 1 }], {
                duration: 400, delay: CLEAR_AT - T.open - 150, easing: 'ease-out', fill: 'both',
            });
            return { tag, x, y };
        });
        later(() => {
            play(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease-in-out', fill: 'forwards' });
            boxes.forEach((b, i) => play(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, delay: 120 + i * 40, fill: 'forwards' }));
        }, CLEAR_AT - T.open);

        // three lanes write in parallel: the name block, the paragraph, the stats
        const kids = (el: HTMLElement | null, test: (c: HTMLElement) => boolean) => (el ? Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement && test(c)) : []);
        const nameLines = [
            ...kids(hp.intro, (c) => c !== hp.h1 && c.tagName !== 'P' && !c.querySelector('p') && c.compareDocumentPosition(hp.h1 as Node) === Node.DOCUMENT_POSITION_FOLLOWING),
            ...kids(hp.h1, () => true),
        ];
        const lanes = [
            nameLines,
            kids(hp.intro, (c) => !nameLines.includes(c) && c !== hp.h1),
            kids(hp.stats, () => true),
        ];
        const seen = new Set<HTMLElement>();
        lanes.forEach((lane) => {
            for (let k = lane.length - 1; k >= 0; k--) if (seen.has(lane[k])) lane.splice(k, 1);
            lane.forEach((el) => seen.add(el));
        });
        const writerNames = ['Founder', 'Bizleap', 'Growth'];
        let writeEnd = CLEAR_AT - T.open;
        lanes.forEach((lane, li) => {
            const agent = writers[li];
            if (!agent) return;
            let at = CLEAR_AT - T.open + 250 + li * 120;
            lane.forEach((el) => {
                const r = el.getBoundingClientRect();
                if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > vh) return;
                const chars = Math.max(1, (el.textContent || '').replace(/\s+/g, ' ').trim().length);
                const dur = Math.min(1800, Math.max(400, chars * 50));
                const steps = `steps(${chars}, end)`;
                // the line is hidden, then written word by word from the left
                play(el, [{ clipPath: 'inset(-10% 100% -10% 0)' }, { clipPath: 'inset(-10% -2% -10% 0)' }], { duration: dur, delay: at, easing: steps, fill: 'backwards' });
                // the agent jumps to the start of the line and rides the writing head
                play(agent.tag, [{ transform: `translate(${agent.x}px, ${agent.y}px)` }, { transform: `translate(${r.left}px, ${r.bottom - 6}px)` }], {
                    duration: 200, delay: at - 200, easing: 'ease-in-out', fill: 'forwards',
                });
                play(agent.tag, [{ transform: `translate(${r.left}px, ${r.bottom - 6}px)` }, { transform: `translate(${r.right}px, ${r.bottom - 6}px)` }], {
                    duration: dur, delay: at, easing: steps, fill: 'forwards',
                });
                agent.x = r.right;
                agent.y = r.bottom - 6;
                // a box tracks the line while it is written, then goes
                const { box, anim } = dragBox(root, r.left - 3, r.top - 3, r.width + 6, r.height + 6, writerNames[li], at - 260, 260);
                anims.push(anim);
                const tab = box.lastElementChild as HTMLElement;
                later(() => {
                    tab.textContent = `${writerNames[li]}  ·  typing`;
                }, at);
                play(box, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: at + dur + 150, fill: 'forwards' });
                at += dur + 90;
            });
            writeEnd = Math.max(writeEnd, at);
        });
        // the other agents keep moving around the hero while the text is written
        const heroTop = 80;
        tags.forEach((a, i) => {
            let at = CLEAR_AT - T.open + 100 + i * 90;
            while (at < writeEnd) {
                const nx = vw * (0.32 + Math.random() * 0.6);
                const ny = heroTop + Math.random() * (vh - heroTop - 60);
                const d = 700 + Math.random() * 500;
                play(a.tag, [{ transform: `translate(${a.x}px, ${a.y}px)` }, { transform: `translate(${nx}px, ${ny}px)` }], {
                    duration: d, delay: at, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards',
                });
                a.x = nx;
                a.y = ny;
                at += d + 150 + Math.random() * 350;
            }
        });
        // then every agent leaves smoothly; nothing stays floating on the hero
        [...tags, ...writers].forEach((w, i) =>
            play(w.tag, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: writeEnd + 200 + i * 50, easing: 'ease-out', fill: 'forwards' })
        );
        later(() => {
            if (header) header.style.visibility = 'visible';
            o.onDone();
        }, T.open + writeEnd + 1400);
    }, T.open);


    return () => {
        timers.forEach((id) => {
            window.clearTimeout(id);
            window.clearInterval(id);
        });
        anims.forEach((a) => a.cancel());
        if (header) header.style.visibility = '';
        if (family) family.style.visibility = '';
        root.textContent = '';
    };
};