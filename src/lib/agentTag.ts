/** Agent cursors and blueprint boxes, as in the "agentic build" reference. Shared by the preloader and the page layer. */
export const AGENTS = [
    { name: 'SEO', color: '#F5C542' },
    { name: 'Meta Ads', color: '#5AA9F0' },
    { name: 'Branding', color: '#4ADE80' },
    { name: 'Web Dev', color: '#F28BB5' },
    { name: 'Strategy', color: '#A99BF5' },
    { name: 'Content', color: '#5AC8E8' },
];
/** blueprint blue */
export const LINE = '#7DB4FF';
export const BLUEPRINT_BG = '#0D1828';

export const makeTag = (name: string, color: string) => {
    const el = document.createElement('div');
    Object.assign(el.style, {
        position: 'absolute',
        left: '0',
        top: '0',
        display: 'flex',
        alignItems: 'flex-start',
        pointerEvents: 'none',
        willChange: 'transform',
        zIndex: '3',
    });
    el.innerHTML =
        `<svg width="13" height="15" viewBox="0 0 13 15" style="display:block"><path d="M1 1 L1 12.5 L4.3 9.4 L6.6 14 L8.4 13.2 L6.2 8.7 L10.8 8.7 Z" fill="${color}" stroke="#0b0b0b" stroke-width="1"/></svg>` +
        `<span style="margin:11px 0 0 1px;display:flex;align-items:center;gap:5px;padding:3px 7px 3px 4px;border-radius:5px;background:${color};color:#0b0b0b;font:600 10px/1 Inter,system-ui,sans-serif;white-space:nowrap">` +
        `<i style="display:inline-block;width:11px;height:9px;border-radius:2px;background:#0b0b0b;opacity:.75"></i>${name}</span>`;
    return el;
};

/**
 * A blueprint box: thin blue frame, white corner handles and a blue label tab with the element name and size.
 * It opens from its top-left corner, as if a cursor were dragging it out. Returns the element.
 */
export const dragBox = (parent: HTMLElement, x: number, y: number, w: number, h: number, label: string, delay: number, dur: number) => {
    const box = document.createElement('div');
    Object.assign(box.style, {
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${w}px`,
        height: `${h}px`,
        border: `1px solid ${LINE}`,
        background: 'rgba(125,180,255,0.05)',
        pointerEvents: 'none',
        zIndex: '2',
    });
    const handle = (css: Record<string, string>) => {
        const d = document.createElement('div');
        Object.assign(d.style, { position: 'absolute', width: '5px', height: '5px', background: '#fff', border: `1px solid ${LINE}`, ...css });
        box.appendChild(d);
    };
    handle({ left: '-3.5px', top: '-3.5px' });
    handle({ right: '-3.5px', top: '-3.5px' });
    handle({ left: '-3.5px', bottom: '-3.5px' });
    handle({ right: '-3.5px', bottom: '-3.5px' });
    const tab = document.createElement('div');
    Object.assign(tab.style, {
        position: 'absolute',
        left: '-1px',
        top: '-17px',
        padding: '2px 6px',
        background: LINE,
        color: '#0D1828',
        font: '600 9px/1.4 Inter,system-ui,sans-serif',
        whiteSpace: 'nowrap',
    });
    tab.textContent = `${label}  ${Math.round(w)} × ${Math.round(h)}`;
    box.appendChild(tab);
    parent.appendChild(box);
    const a = box.animate(
        [{ clipPath: 'inset(-20px calc(100% + 6px) calc(100% + 6px) -6px)' }, { clipPath: 'inset(-20px -6px -6px -6px)' }],
        { duration: dur, delay, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'both' }
    );
    return { box, anim: a };
};