/**
 * Opening sequence in the site's flat black and gold: a dot that stretches into a bar of light, the letters of the
 * first name flying out of it, the word changing letter by letter into the surname, and then the surname travelling
 * to where it sits in the hero while the hero builds around it.
 */
export interface PreloaderOptions {
    first: string;
    second: string;
    subline: string;
    /** called when the word starts travelling, so the hero can start building underneath */
    onReveal: () => void;
    /** called when everything is gone */
    onDone: () => void;
}

const T = {
    burst: 400,
    scramble: 2050,
    sub: 3400,
    /** the word leaves the middle and travels to its place in the hero */
    open: 4250,
    fly: 1200,
};
/** the hero starts building (behind the dark overlay) a little before the word sets off */
const PREP = T.open - 1100;
const DONE = T.open + T.fly + 450;

const GOLD = '#D6A11F';
const WHITE = '#F5F3EE';
const FONT = "'Anton', 'Impact', sans-serif";
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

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

    // ---- the surname travels to where it sits in the hero while the hero builds around it
    window.scrollTo(0, 0);
    const header = document.querySelector<HTMLElement>('header');
    if (header) header.style.visibility = 'hidden';
    // the real line stays hidden until the travelling word has landed on it
    const family = document.querySelector<HTMLElement>('section h1 > span:nth-of-type(2)');
    if (family) family.style.visibility = 'hidden';
    const EASE = 'cubic-bezier(0.76, 0, 0.18, 1)';

    // the hero starts building behind the dark overlay
    later(o.onReveal, PREP);

    later(() => {
        const from = word.getBoundingClientRect();
        let dx = 0;
        let dy = 0;
        let s = 1;
        if (family) {
            const range = document.createRange();
            range.selectNodeContents(family);
            const to = range.getBoundingClientRect();
            // the real line starts a little lower (it slides up as it appears), so measure where it will end up
            const lift = new DOMMatrix(getComputedStyle(family).transform === 'none' ? undefined : getComputedStyle(family).transform).m42;
            const toTop = to.top - lift;
            s = to.width / from.width;
            dx = to.left + to.width / 2 - (from.left + from.width / 2);
            dy = toTop + to.height / 2 - (from.top + from.height / 2);
        }
        play(sub, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-in' });
        play(word, [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }], { duration: T.fly, easing: EASE });
        letters.forEach((el) => play(el, [{ color: GOLD }, { color: WHITE }], { duration: 600, delay: 600, easing: 'ease-in-out' }));
        // the dark overlay clears so the already built hero shows up while the word is still on its way
        play(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 450, easing: 'ease-in-out' });
        if (header) {
            header.style.visibility = 'visible';
            play(header, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 550, easing: 'ease-out' });
        }
    }, T.open);

    // hand over: the real line appears exactly where the word has landed
    later(() => {
        if (family) family.style.visibility = 'visible';
        play(word, [{ opacity: 1 }, { opacity: 0 }], { duration: 140 });
    }, T.open + T.fly - 30);

    later(() => {
        o.onDone();
    }, DONE);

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