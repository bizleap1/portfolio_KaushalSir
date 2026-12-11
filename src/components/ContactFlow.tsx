import { useEffect, useRef, useState } from 'react';
import { whatsappNumber } from '../data/site.ts';

const needs = ['Brand strategy', 'Website', 'Digital marketing', 'Speaking session', 'Something else'] as const;

const sizes = [
    { label: 'Small', hint: 'A quick fix or a one-off task' },
    { label: 'Medium', hint: 'A few weeks of focused work' },
    { label: 'Large', hint: 'A big build or an ongoing engagement' },
] as const;

const TOTAL = 3;

/** One question at a time. The answers go to Kaushal as a ready-made WhatsApp message (no server needed). */
export const ContactFlow = () => {
    const [step, setStep] = useState(1);
    const [need, setNeed] = useState('');
    const [size, setSize] = useState('');
    const [number, setNumber] = useState('');
    const [other, setOther] = useState(false);
    const [otherText, setOtherText] = useState('');
    const otherRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (step === 3 && !sent) inputRef.current?.focus({ preventScroll: true });
    }, [step, sent]);

    useEffect(() => {
        if (other) otherRef.current?.focus({ preventScroll: true });
    }, [other]);

    const continueOther = (e: React.FormEvent) => {
        e.preventDefault();
        const text = otherText.trim();
        if (!text) return;
        setNeed(text);
        setStep(2);
    };

    const digits = number.replace(/\D/g, '');
    const message =
        `Hi Kaushal, I found you through your website.\n` +
        `I need: ${need}\n` +
        `Project size: ${size}\n` +
        `My WhatsApp number: ${number.trim()}`;
    const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (digits.length < 10 || digits.length > 15) {
            setError('Please enter a valid WhatsApp number, with country code if it is not an Indian number.');
            return;
        }
        setError('');
        setSent(true);
        window.open(waLink, '_blank', 'noopener,noreferrer');
    };

    const optionClass =
        'group flex w-full items-baseline justify-between gap-6 border-b border-grey-secondary/20 py-4 text-left outline-none transition-colors duration-300 hover:border-gold-primary focus-visible:border-gold-primary';
    const linkClass =
        'font-sans text-xs font-semibold uppercase tracking-[0.25em] outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep';

    return (
        <div className="w-full max-w-lg" data-cursor="interactable">
            {/* Progress */}
            <div className="mb-8">
                <div className="mb-3 flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.3em] text-grey-secondary">
                    <span>Answer 3 quick questions</span>
                    <span>{sent ? 'Done' : `Step ${step} of ${TOTAL}`}</span>
                </div>
                <div className="h-px w-full bg-grey-secondary/20">
                    <div className="h-px bg-gold-primary transition-all duration-500 ease-out" style={{ width: `${((sent ? TOTAL : step) / TOTAL) * 100}%` }} />
                </div>
            </div>

            <div aria-live="polite" className="min-h-[340px]">
                {sent ? (
                    <div>
                        <h3 className="font-display text-3xl md:text-4xl uppercase leading-tight text-white-primary mb-4">Thank you</h3>
                        <p className="font-sans text-base font-light leading-relaxed text-grey-secondary mb-8">
                            WhatsApp should have opened with your message ready. Just press send and I will reply there. If nothing opened, use the link below.
                        </p>
                        <a href={waLink} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-gold-primary mr-8 inline-block py-2`}>
                            Open WhatsApp
                        </a>
                        <button
                            type="button"
                            onClick={() => { setSent(false); setStep(1); setNeed(''); setSize(''); setNumber(''); setOther(false); setOtherText(''); }}
                            className={`${linkClass} text-grey-secondary hover:text-gold-primary transition-colors inline-block py-2`}
                        >
                            Start again
                        </button>
                    </div>
                ) : step === 1 ? (
                    <div>
                        <h3 className="font-display text-3xl md:text-4xl uppercase leading-tight text-white-primary mb-6">What do you need?</h3>
                        <div className="border-t border-grey-secondary/20">
                            {needs.map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    className={optionClass}
                                    onClick={() => {
                                        if (n === 'Something else') { setOther(true); return; }
                                        setOther(false);
                                        setNeed(n);
                                        setStep(2);
                                    }}
                                >
                                    <span className="flex items-baseline gap-5">
                                        <span aria-hidden="true" className="w-6 font-sans text-xs tracking-widest text-gold-primary/70">{String(needs.indexOf(n) + 1).padStart(2, '0')}</span>
                                        <span className={`font-sans text-lg transition-colors duration-300 group-hover:text-gold-primary ${n === 'Something else' && other ? 'text-gold-primary' : 'text-white-primary'}`}>{n}</span>
                                    </span>
                                    <span aria-hidden="true" className="font-sans text-grey-secondary transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-primary">→</span>
                                </button>
                            ))}
                        </div>
                        {other && (
                            <form onSubmit={continueOther} className="mt-6">
                                <label htmlFor="contact-other" className="sr-only">Tell me what you need</label>
                                <input
                                    id="contact-other"
                                    ref={otherRef}
                                    type="text"
                                    value={otherText}
                                    onChange={(e) => setOtherText(e.target.value)}
                                    maxLength={120}
                                    placeholder="Tell me in a few words"
                                    className="w-full border-0 border-b border-grey-secondary/40 bg-transparent py-3 font-sans text-lg text-white-primary placeholder:text-grey-secondary/60 outline-none transition-colors duration-300 focus:border-gold-primary"
                                />
                                <button
                                    type="submit"
                                    disabled={!otherText.trim()}
                                    className={`${linkClass} group mt-5 py-2 text-gold-primary disabled:opacity-40 disabled:cursor-not-allowed`}
                                >
                                    <span className="relative inline-block pb-1">
                                        Continue
                                        <span className="absolute bottom-0 left-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
                                    </span>
                                </button>
                            </form>
                        )}
                    </div>
                ) : step === 2 ? (
                    <div>
                        <h3 className="font-display text-3xl md:text-4xl uppercase leading-tight text-white-primary mb-6">How big is the project?</h3>
                        <div className="border-t border-grey-secondary/20">
                            {sizes.map((s) => (
                                <button key={s.label} type="button" className={optionClass} onClick={() => { setSize(s.label); setStep(3); }}>
                                    <span className="flex items-baseline gap-5">
                                        <span aria-hidden="true" className="w-6 font-sans text-xs tracking-widest text-gold-primary/70">{String(sizes.indexOf(s) + 1).padStart(2, '0')}</span>
                                        <span className="font-sans text-lg text-white-primary group-hover:text-gold-primary transition-colors duration-300">{s.label}</span>
                                    </span>
                                    <span className="font-sans text-sm font-light text-grey-secondary text-right">{s.hint}</span>
                                </button>
                            ))}
                        </div>
                        <button type="button" onClick={() => setStep(1)} className={`${linkClass} mt-6 py-2 text-grey-secondary hover:text-gold-primary transition-colors`}>
                            Back
                        </button>
                    </div>
                ) : (
                    <form onSubmit={submit} noValidate>
                        <h3 className="font-display text-3xl md:text-4xl uppercase leading-tight text-white-primary mb-6">What's your WhatsApp number?</h3>
                        <label htmlFor="contact-whatsapp" className="sr-only">WhatsApp number</label>
                        <input
                            id="contact-whatsapp"
                            ref={inputRef}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={number}
                            onChange={(e) => { setNumber(e.target.value); if (error) setError(''); }}
                            placeholder="+91 98765 43210"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? 'contact-whatsapp-error' : undefined}
                            className="w-full border-0 border-b border-grey-secondary/40 bg-transparent py-4 font-sans text-xl text-white-primary placeholder:text-grey-secondary/60 outline-none transition-colors duration-300 focus:border-gold-primary"
                        />
                        {error && <p id="contact-whatsapp-error" className="mt-3 font-sans text-sm text-red-400">{error}</p>}
                        <p className="mt-4 font-sans text-sm font-light text-grey-secondary">
                            {need} · {size} project. This opens WhatsApp with your message ready to send.
                        </p>
                        <div className="mt-8 flex items-center gap-8">
                            <button type="submit" className={`${linkClass} group py-2 text-gold-primary`}>
                                <span className="relative inline-block pb-1">
                                    Send on WhatsApp
                                    <span className="absolute bottom-0 left-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
                                </span>
                            </button>
                            <button type="button" onClick={() => setStep(2)} className={`${linkClass} py-2 text-grey-secondary hover:text-gold-primary transition-colors`}>
                                Back
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};