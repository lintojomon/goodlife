import { useEffect, useRef, useState } from 'react';
import './App.css';

/* ── responsive hook ── */
function useWindowWidth() {
  const [w, setW] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 1440);
  useEffect(() => {
    const handle = () => setW(window.innerWidth);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);
  return w;
}

const LOGO = 'https://framerusercontent.com/images/Lihv5o7vmnAgCeZDzWhqFsLAUA.png';
const HERO_IMG = 'https://framerusercontent.com/images/uvZuvD3b4GlGJGdW7dpvsPz13iY.png';
const IMG_BROWSER = 'https://framerusercontent.com/images/f30qh9MpEIb2maoXj1wf1S44NU.png';
const IMG_MEMORY = 'https://framerusercontent.com/images/c902AppdFEkyCsco33WOzbrUVU8.png';
const IMG_LISTS = 'https://framerusercontent.com/images/UN7Bbf3zIQ4mEPu3jK6dJckJA.png';
const IMG_PRIVACY = 'https://framerusercontent.com/images/wqzTBVnz6opOmjPbzk8DPD6OU.png';
const VIDEO_COMPANION = 'https://framerusercontent.com/assets/2Zb7xKsaB61aArojWHODHJZ3ew.mp4';
const IMG_COMPANION = 'https://framerusercontent.com/images/FK7URv5b28mczgJOmCCsiyzXO8.png';
const IMG_COMPANION2 = 'https://framerusercontent.com/images/VpGp0aXw0UavAqUzHpe5dtpqTFU.png';
const IMG_COMPANION3 = 'https://framerusercontent.com/images/gJ2RS3ucvFXZeyf8nsRDxHoe7c.png';
const IMG_LOGO_STRIP = 'https://framerusercontent.com/images/l0IM8nL3wltdig0ygBLGyL0.png';

function App() {
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const w = useWindowWidth();
  const isMobile = w < 1440;

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 10 || currentY < lastScrollY.current) {
        setNavVisible(true);
      } else if (currentY > lastScrollY.current + 4) {
        setNavVisible(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#fff', color: '#0a0a0a', overflowX: 'hidden', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>

      {/* NAVBAR — full-width blur bar, content centered at 1200px */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        transform: `translateY(${navVisible ? '0px' : '-110%'})`,
        transition: 'transform 0.35s cubic-bezier(0.44, 0, 0.56, 1)',
        zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        background: 'none',
        boxShadow: 'none',
        overflow: 'hidden',
      }}>
        {/* inner centred strip — matches real site 1200px / padding 24px 80px */}
        <div style={{
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
          padding: isMobile ? '16px 20px' : '24px 80px',
        }}>
        {/* Goodlife wordmark SVG — exact paths from real site, white fill */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 161.878 32" overflow="visible"
          style={{ width: isMobile ? '120px' : '162px', height: isMobile ? '24px' : '32px', flexShrink: 0 }}>
          <g>
            <path d="M 146.921 18.493 L 156.295 18.493 C 156.238 17.328 155.813 16.348 155.017 15.552 C 154.249 14.757 153.114 14.359 151.608 14.359 C 150.245 14.359 149.137 14.786 148.284 15.638 C 147.432 16.49 146.978 17.442 146.921 18.493 Z M 156.849 23.947 L 161.579 25.353 C 161.011 27.285 159.889 28.875 158.213 30.125 C 156.565 31.375 154.505 32 152.034 32 C 149.023 32 146.467 30.992 144.365 28.975 C 142.262 26.929 141.211 24.202 141.211 20.794 C 141.211 17.555 142.234 14.913 144.279 12.868 C 146.325 10.794 148.739 9.758 151.523 9.758 C 154.761 9.758 157.29 10.723 159.107 12.655 C 160.954 14.587 161.878 17.243 161.878 20.623 C 161.878 20.85 161.862 21.106 161.834 21.39 C 161.834 21.674 161.834 21.901 161.834 22.072 L 161.791 22.37 L 146.793 22.37 C 146.85 23.734 147.39 24.87 148.412 25.779 C 149.435 26.688 150.656 27.142 152.077 27.142 C 154.492 27.142 156.083 26.077 156.849 23.947 Z" fill="rgb(255,255,255)" />
            <path d="M 138.621 5.198 C 137.825 5.198 137.129 5.426 136.533 5.88 C 135.965 6.306 135.681 7.045 135.681 8.096 L 135.681 10.397 L 140.41 10.397 L 140.41 15.254 L 135.681 15.254 L 135.681 31.361 L 129.971 31.361 L 129.971 15.254 L 126.477 15.254 L 126.477 10.397 L 129.971 10.397 L 129.971 8.011 C 129.971 5.653 130.653 3.764 132.016 2.343 C 133.408 0.923 135.269 0.213 137.598 0.213 C 138.848 0.213 139.785 0.355 140.41 0.639 L 140.41 5.411 C 139.927 5.269 139.331 5.198 138.621 5.198 Z" fill="rgb(255,255,255)" />
            <path d="M 123.693 31.361 L 118.026 31.361 L 118.026 10.397 L 123.693 10.397 Z M 117.344 3.537 C 117.344 2.571 117.685 1.747 118.367 1.065 C 119.048 0.355 119.872 0 120.838 0 C 121.804 0 122.628 0.341 123.309 1.023 C 123.991 1.704 124.332 2.542 124.332 3.537 C 124.332 4.474 123.991 5.284 123.309 5.965 C 122.628 6.647 121.804 6.988 120.838 6.988 C 119.872 6.988 119.048 6.647 118.367 5.965 C 117.685 5.284 117.344 4.474 117.344 3.537 Z" fill="rgb(255,255,255)" />
            <path d="M 112.808 31.361 L 107.141 31.361 L 107.141 0.511 L 112.808 0.511 Z" fill="rgb(255,255,255)" />
            <path d="M 101.85 0.511 L 101.85 27.568 C 101.85 28.96 101.907 30.225 102.02 31.361 L 96.609 31.361 C 96.467 30.651 96.396 29.841 96.396 28.932 C 95.913 29.813 95.146 30.523 94.095 31.063 C 93.072 31.602 91.879 31.872 90.516 31.872 C 87.533 31.872 85.076 30.835 83.144 28.762 C 81.241 26.66 80.289 24.018 80.289 20.836 C 80.289 17.74 81.227 15.141 83.101 13.039 C 85.005 10.936 87.419 9.885 90.345 9.885 C 93.356 9.885 95.331 10.752 96.268 12.485 L 96.268 0.511 Z M 85.999 20.836 C 85.999 22.683 86.482 24.146 87.448 25.225 C 88.414 26.276 89.663 26.802 91.197 26.802 C 92.703 26.802 93.939 26.262 94.904 25.182 C 95.87 24.103 96.353 22.64 96.353 20.794 C 96.353 18.976 95.87 17.555 94.904 16.533 C 93.939 15.482 92.703 14.956 91.197 14.956 C 89.692 14.956 88.442 15.482 87.448 16.533 C 86.482 17.584 85.999 19.018 85.999 20.836 Z" fill="rgb(255,255,255)" />
            <path d="M 63.459 25.268 C 64.51 26.319 65.774 26.844 67.251 26.844 C 68.728 26.844 69.978 26.319 71.001 25.268 C 72.052 24.217 72.578 22.754 72.578 20.879 C 72.578 19.004 72.052 17.541 71.001 16.49 C 69.978 15.439 68.728 14.913 67.251 14.913 C 65.774 14.913 64.51 15.439 63.459 16.49 C 62.436 17.541 61.925 19.004 61.925 20.879 C 61.925 22.754 62.436 24.217 63.459 25.268 Z M 59.368 12.911 C 61.471 10.809 64.098 9.758 67.251 9.758 C 70.404 9.758 73.018 10.809 75.092 12.911 C 77.194 15.013 78.245 17.669 78.245 20.879 C 78.245 24.089 77.194 26.745 75.092 28.847 C 73.018 30.949 70.404 32 67.251 32 C 64.098 32 61.471 30.949 59.368 28.847 C 57.295 26.745 56.258 24.089 56.258 20.879 C 56.258 17.669 57.295 15.013 59.368 12.911 Z" fill="rgb(255,255,255)" />
            <path d="M 39.428 25.268 C 40.479 26.319 41.743 26.844 43.22 26.844 C 44.697 26.844 45.947 26.319 46.97 25.268 C 48.021 24.217 48.546 22.754 48.546 20.879 C 48.546 19.004 48.021 17.541 46.97 16.49 C 45.947 15.439 44.697 14.913 43.22 14.913 C 41.743 14.913 40.479 15.439 39.428 16.49 C 38.405 17.541 37.894 19.004 37.894 20.879 C 37.894 22.754 38.405 24.217 39.428 25.268 Z M 35.337 12.911 C 37.439 10.809 40.067 9.758 43.22 9.758 C 46.373 9.758 48.987 10.809 51.06 12.911 C 53.162 15.013 54.213 17.669 54.213 20.879 C 54.213 24.089 53.162 26.745 51.06 28.847 C 48.987 30.949 46.373 32 43.22 32 C 40.067 32 37.439 30.949 35.337 28.847 C 33.264 26.745 32.227 24.089 32.227 20.879 C 32.227 17.669 33.264 15.013 35.337 12.911 Z" fill="rgb(255,255,255)" />
            <path d="M 29.145 31.361 L 24.373 31.361 L 23.989 27.91 C 23.222 29.074 22.072 30.054 20.538 30.849 C 19.032 31.616 17.214 32 15.084 32 C 10.88 32 7.315 30.565 4.389 27.696 C 1.463 24.827 0 21.021 0 16.277 C 0 11.561 1.506 7.755 4.517 4.857 C 7.556 1.96 11.206 0.511 15.467 0.511 C 19.16 0.511 22.171 1.406 24.501 3.196 C 26.859 4.985 28.449 7.187 29.273 9.8 L 23.648 11.803 C 23.194 10.241 22.271 8.891 20.879 7.755 C 19.515 6.59 17.712 6.008 15.467 6.008 C 12.911 6.008 10.681 6.889 8.778 8.65 C 6.903 10.411 5.965 12.953 5.965 16.277 C 5.965 19.544 6.874 22.086 8.692 23.904 C 10.539 25.722 12.811 26.631 15.51 26.631 C 18.01 26.631 19.927 26.006 21.262 24.756 C 22.598 23.478 23.379 22.143 23.606 20.751 L 14.061 20.751 L 14.061 15.638 L 29.145 15.638 Z" fill="rgb(255,255,255)" />
          </g>
        </svg>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        overflowX: 'hidden',
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-start', textAlign: 'center',
        padding: isMobile ? '120px 18px 80px' : '192px 24px 160px',
        background: '#ffffff',
      }}>
        {/* z-index 1 — correct background video (same URL as SSR HTML confirms) */}
        <video
          src={VIDEO_COMPANION}
          autoPlay loop muted playsInline
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: '50% 50%',
            opacity: 1, pointerEvents: 'none', zIndex: 1,
          }}
        />
        {/* z-index 2 — primary gradient (exact real-site CSS, dominates video) */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(180deg, #1270df 0%, rgba(255,255,255,0.5) 65%, rgb(255,255,255) 87%)',
          pointerEvents: 'none', zIndex: 2,
        }} />
        {/* z-index 3 — white bottom fade extended to cover hero image fully */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, width: '100%', height: '55%',
          background: 'linear-gradient(to bottom, transparent 0%, #ffffff 100%)',
          pointerEvents: 'none', zIndex: 3,
        }} />
        {/* z-index 4 — meteor shooting stars (22.6deg, exact real-site positions) */}
        {[
          { top:   7, left: -172, width: 110, dur: '3.2s', delay: '0.0s'  },
          { top:  37, left: -162, width: 100, dur: '3.8s', delay: '1.4s'  },
          { top: 107, left: -182, width: 100, dur: '3.0s', delay: '0.7s'  },
          { top: 127, left: -182, width: 100, dur: '3.5s', delay: '2.8s'  },
          { top: 217, left: -182, width: 100, dur: '4.2s', delay: '5.2s'  },
          { top: -63, left: -162, width: 100, dur: '2.8s', delay: '4.0s'  },
          { top: -63, left:  -72, width: 100, dur: '3.3s', delay: '2.1s'  },
          { top: -73, left:  -12, width: 100, dur: '3.6s', delay: '6.5s'  },
          { top: 170, left: -130, width:  80, dur: '2.5s', delay: '8.0s'  },
          { top: -20, left:   30, width:  90, dur: '3.0s', delay: '3.6s'  },
        ].map((m, i) => (
          <div
            key={i}
            className="meteor"
            style={{
              top: m.top, left: m.left, width: m.width,
              '--dur': m.dur, '--delay': m.delay,
              zIndex: 4,
            }}
          >
            <div className="meteor-glow" />
          </div>
        ))}

        {/* Content column — max-width 780px matching framer-nfklv h1 width */}
        <div style={{
          position: 'relative', zIndex: 5,
          width: '100%', maxWidth: '780px',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center',
        }}>
          {/* Text block — gap 20px between h1, p1, p2 */}
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '20px', width: '100%',
          }}>
            {/* H1: desktop 64px → mobile 32px (real site breakpoints) */}
            <h1 style={{
              fontSize: 'clamp(32px, 4.5vw, 64px)', fontWeight: 800, lineHeight: 1.15,
              color: 'rgb(255,255,255)', letterSpacing: '-0.2px',
              textAlign: 'center', margin: 0, width: '100%',
            }}>
              Your Personal Intelligent<br />Shopping Companion
            </h1>
            <p style={{
              fontSize: 'clamp(15px, 1.3vw, 18px)', fontWeight: 700,
              letterSpacing: '-0.1px', lineHeight: '1.6em',
              color: 'rgb(255,255,255)', textAlign: 'center',
              width: '100%', margin: 0,
            }}>
              Get the right products at the best deals, for you
            </p>
            <p style={{
              fontSize: 'clamp(15px, 1.3vw, 18px)', fontWeight: 400,
              letterSpacing: '-0.1px', lineHeight: '1.6em',
              color: 'rgb(255,255,255)', textAlign: 'center',
              width: '330px', maxWidth: '100%', margin: 0,
            }}>
              Join the waitlist to get early access
            </p>
          </div>

          {/* Form — sits directly below text block, no gap (gap:0 in real site) */}
          {/* 512px wide matching framer-zvx1q7-container */}
          <div style={{
            width: '100%', maxWidth: '512px', marginTop: '24px',
            display: 'flex', flexDirection: 'column', alignItems: 'stretch',
            fontFamily: 'Inter, sans-serif',
          }}>
            <div style={{ marginBottom: '8px' }}>
              <input
                type="email"
                placeholder="Enter your Email"
                style={{
                  display: 'block',
                  width: '100%', padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #0000ff',
                  background: '#ffffff',
                  color: '#333', fontSize: '12px',
                  outline: 'none', boxSizing: 'border-box',
                  fontFamily: 'Inter, sans-serif',
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
              <button
                type="button"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  padding: '12px 36px',
                  borderRadius: '8px',
                  background: '#860fe0',
                  color: 'rgb(241, 243, 246)',
                  fontWeight: 600,
                  fontSize: '14px',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.01em',
                  whiteSpace: 'nowrap',
                  minWidth: 0,
                  maxWidth: '100%',
                }}
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 5, marginTop: '100px', width: '100%', maxWidth: '1000px', padding: '0 16px' }}>
          <img
            src={HERO_IMG}
            alt="Goodlife App"
            style={{ width: '100%', borderRadius: '20px', boxShadow: '0 40px 100px rgba(37,99,235,0.25)', display: 'block' }}
          />
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section style={{ padding: isMobile ? '96px 18px 80px' : '96px 20px 80px', background: '#ffffff' }}>
        {/* Cards 1–4: max-width 1132px, gap 72px desktop / 32px mobile */}
        <div style={{ maxWidth: '1132px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: isMobile ? '32px' : '72px', marginBottom: '32px' }}>

          {/* CARD 1 - Browser Extension — mint bg, teal accent #39ac87 */}
          <div style={{
            borderRadius: '32px', background: '#f0faf7',
            border: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center',
            padding: isMobile ? '24px' : '24px 24px 24px 64px', gap: isMobile ? '32px' : '187px', overflow: 'hidden',
          }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', order: isMobile ? 1 : 0 }}>
              <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: 600, lineHeight: 1.3, color: '#39ac87', width: '100%' }}>
                Shop like always.<br />Save like never before.
              </h2>
              <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgb(144,147,153)', lineHeight: 1.5, width: '100%' }}>
                Goodlife&apos;s browser plugin finds personalized savings, compares prices across stores, and rewards you as you shop.
              </p>
            </div>
            <div style={{ flexShrink: 0, width: isMobile ? '100%' : '478px', height: isMobile ? 'auto' : '478px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '44px', overflow: 'hidden', order: isMobile ? 0 : 1 }}>
              <img src={IMG_BROWSER} alt="Browser Extension" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>

          {/* CARD 2 - Visual Shopping Memory — cream bg, amber accent #f09707 */}
          <div style={{
            borderRadius: '32px', background: '#fff9f0',
            border: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center',
            padding: '24px', gap: isMobile ? '32px' : '146px', overflow: 'hidden',
          }}>
            <div style={{ flexShrink: 0, width: isMobile ? '100%' : '478px', height: isMobile ? 'auto' : '478px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '24px', overflow: 'hidden', order: isMobile ? 0 : 0 }}>
              <img src={IMG_MEMORY} alt="Shopping Memory" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', order: isMobile ? 1 : 1 }}>
              <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: 600, lineHeight: 1.3, color: '#f09707', width: '100%' }}>
                Your private, visual shopping memory.
              </h2>
              <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgb(144,147,153)', lineHeight: 1.5, width: '100%' }}>
                Instantly rediscover products you&apos;ve seen before. Filter by store, category, or date to find anything in seconds.
              </p>
            </div>
          </div>

          {/* CARD 3 - Smart Shopping Lists — ice blue bg, cyan accent #12b0db */}
          <div style={{
            borderRadius: '32px', background: '#f5fdff',
            border: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center',
            padding: isMobile ? '24px' : '24px 24px 24px 64px', gap: isMobile ? '32px' : '187px', overflow: 'hidden',
          }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', order: isMobile ? 1 : 0 }}>
              <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: 600, lineHeight: 1.3, color: '#12b0db', width: '100%' }}>
                Plan smarter. Save more.
              </h2>
              <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgb(144,147,153)', lineHeight: 1.5, width: '100%' }}>
                Smart Shopping Lists forecast spend, track savings, and optimize where to buy, with your assistant helping across your dashboard and text messaging.
              </p>
            </div>
            <div style={{ flexShrink: 0, width: isMobile ? '100%' : '478px', height: isMobile ? 'auto' : '478px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '24px', overflow: 'hidden', order: isMobile ? 0 : 1 }}>
              <img src={IMG_LISTS} alt="Smart Shopping Lists" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>

          {/* CARD 4 - Privacy — white bg, blue accent #2269ee */}
          <div style={{
            borderRadius: '32px', background: '#fff',
            border: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center',
            padding: '24px', gap: isMobile ? '32px' : '146px', overflow: 'hidden',
          }}>
            <div style={{ flexShrink: 0, width: isMobile ? '100%' : '478px', height: isMobile ? 'auto' : '478px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '24px', overflow: 'hidden', order: 0 }}>
              <img src={IMG_PRIVACY} alt="Privacy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', order: 1 }}>
              <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: 600, lineHeight: 1.3, color: '#2269ee', width: '100%' }}>
                Shop for products.<br />Don&apos;t be the product.
              </h2>
              <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgb(144,147,153)', lineHeight: 1.5, width: '100%' }}>
                At Goodlife, you&apos;re the boss, not the product. Like a member of a private club, your shopping stays personal.
              </p>
            </div>
          </div>

        </div>

        {/* Card 5 — Companion: 1292px container, gap 36px, heading + 3-image row */}
        <div style={{ maxWidth: '1292px', margin: '0 auto', padding: isMobile ? '0 16px' : '0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '36px' }}>
          {/* Heading */}
          <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: 600, lineHeight: 1.3, color: 'rgb(18,112,223)', textAlign: 'center', margin: 0, width: '100%' }}>
            Your companion, always by your side
          </h2>
          {/* 3 images in a row (desktop) / column (mobile) */}
          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: '16px', width: '100%' }}>
            <div style={{ flex: isMobile ? 'none' : '0 0 420px', width: isMobile ? '100%' : '420px', height: isMobile ? 'auto' : '420px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '12px', overflow: 'hidden' }}>
              <img src={IMG_COMPANION} alt="Companion chat" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ flex: isMobile ? 'none' : '0 0 420px', width: isMobile ? '100%' : '420px', height: isMobile ? 'auto' : '420px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '12px', overflow: 'hidden' }}>
              <img src={IMG_COMPANION2} alt="Browser extension" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ flex: isMobile ? 'none' : '0 0 420px', width: isMobile ? '100%' : '420px', height: isMobile ? 'auto' : '420px', aspectRatio: isMobile ? '1/1' : undefined, borderRadius: '12px', overflow: 'hidden' }}>
              <img src={IMG_COMPANION3} alt="Text messages" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>

      </section>

      {/* BOTTOM CTA — framer-p5u4gj: bg #fff, padding 60px 80px */}
      <section style={{
        background: '#ffffff',
        padding: isMobile ? '60px 20px' : '60px 80px',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}>
        {/* Card — framer-1qbnx6e: border 1px #e5e7eb, border-radius 16px, bg image (logo strip) right-aligned */}
        <div style={{
          position: 'relative',
          width: '100%', maxWidth: '1440px',
          borderRadius: '16px',
          border: '1px solid #e5e7eb',
          overflow: 'visible',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: isMobile ? '32px' : '32px',
          padding: isMobile ? '40px 20px' : '60px 40px',
        }}>
          {/* Background image — logo strip, right-aligned, object-fit cover */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '16px', overflow: 'hidden', zIndex: 0,
          }}>
            <img
              src={IMG_LOGO_STRIP}
              aria-hidden="true"
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'right center',
                pointerEvents: 'none', display: 'block',
              }}
            />
          </div>
          {/* Meteor overlay */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '16px',
            overflow: 'hidden', zIndex: 1, pointerEvents: 'none',
          }}>
            {[
              { top:  40, left: -100, width: 120, dur: '3.2s', delay: '0.0s' },
              { top:  90, left:  -80, width: 100, dur: '3.8s', delay: '1.4s' },
              { top: 160, left: -120, width: 100, dur: '3.0s', delay: '0.7s' },
              { top: 200, left: -140, width:  90, dur: '3.5s', delay: '2.8s' },
              { top: 280, left: -100, width: 100, dur: '4.2s', delay: '5.2s' },
              { top:  10, left:  -60, width:  80, dur: '2.8s', delay: '4.0s' },
              { top: 330, left:  -40, width:  90, dur: '3.3s', delay: '2.1s' },
            ].map((m, i) => (
              <div key={i} className="meteor" style={{ top: m.top, left: m.left, width: m.width, '--dur': m.dur, '--delay': m.delay }}>
                <div className="meteor-glow" />
              </div>
            ))}
          </div>

          {/* Text + button */}
          <div style={{
            position: 'relative', zIndex: 10,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: isMobile ? '16px' : '20px',
            width: '100%',
          }}>
            <h2 style={{
              fontSize: isMobile ? '20px' : '36px', fontWeight: 700,
              letterSpacing: '-0.01em', lineHeight: isMobile ? '1.3' : '42px',
              color: 'rgb(255,255,255)', textAlign: 'center',
              width: '100%', maxWidth: isMobile ? '100%' : '626px', margin: 0,
              boxSizing: 'border-box',
            }}>
              Get early access <br />to your personal intelligent shopping companion
            </h2>
            <p style={{
              fontSize: isMobile ? '15px' : '18px', fontWeight: 500,
              letterSpacing: '-0.01em', lineHeight: '1.5',
              color: 'rgba(255,255,255,0.8)', textAlign: 'center',
              margin: 0, width: '100%', maxWidth: isMobile ? '100%' : '500px',
              boxSizing: 'border-box',
            }}>
              Saving you more on everything from groceries to gifts
            </p>
            <a
              href="#hero"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                padding: '12px 36px', borderRadius: '8px',
                background: '#ffffff', color: 'rgb(17,112,222)',
                fontWeight: 600, fontSize: '16px',
                textDecoration: 'none', border: 'none',
                cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: 'rgb(249,250,251)', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '1200px', padding: isMobile ? '60px 20px 16px' : '60px 80px 16px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Top row: Logo+tagline LEFT, links RIGHT — stacks on mobile */}
          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '60px' : '640px', alignItems: 'flex-start', width: '100%' }}>
            {/* Left: dark wordmark + tagline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 161.878 32" overflow="visible"
                style={{ width: '105px', height: '21px', flexShrink: 0 }}>
                <g fill="#93C5FD">
                  <path d="M 146.921 18.493 L 156.295 18.493 C 156.238 17.328 155.813 16.348 155.017 15.552 C 154.249 14.757 153.114 14.359 151.608 14.359 C 150.245 14.359 149.137 14.786 148.284 15.638 C 147.432 16.49 146.978 17.442 146.921 18.493 Z M 156.849 23.947 L 161.579 25.353 C 161.011 27.285 159.889 28.875 158.213 30.125 C 156.565 31.375 154.505 32 152.034 32 C 149.023 32 146.467 30.992 144.365 28.975 C 142.262 26.929 141.211 24.202 141.211 20.794 C 141.211 17.555 142.234 14.913 144.279 12.868 C 146.325 10.794 148.739 9.758 151.523 9.758 C 154.761 9.758 157.29 10.723 159.107 12.655 C 160.954 14.587 161.878 17.243 161.878 20.623 C 161.878 20.85 161.862 21.106 161.834 21.39 C 161.834 21.674 161.834 21.901 161.834 22.072 L 161.791 22.37 L 146.793 22.37 C 146.85 23.734 147.39 24.87 148.412 25.779 C 149.435 26.688 150.656 27.142 152.077 27.142 C 154.492 27.142 156.083 26.077 156.849 23.947 Z" />
                  <path d="M 138.621 5.198 C 137.825 5.198 137.129 5.426 136.533 5.88 C 135.965 6.306 135.681 7.045 135.681 8.096 L 135.681 10.397 L 140.41 10.397 L 140.41 15.254 L 135.681 15.254 L 135.681 31.361 L 129.971 31.361 L 129.971 15.254 L 126.477 15.254 L 126.477 10.397 L 129.971 10.397 L 129.971 8.011 C 129.971 5.653 130.653 3.764 132.016 2.343 C 133.408 0.923 135.269 0.213 137.598 0.213 C 138.848 0.213 139.785 0.355 140.41 0.639 L 140.41 5.411 C 139.927 5.269 139.331 5.198 138.621 5.198 Z" />
                  <path d="M 123.693 31.361 L 118.026 31.361 L 118.026 10.397 L 123.693 10.397 Z M 117.344 3.537 C 117.344 2.571 117.685 1.747 118.367 1.065 C 119.048 0.355 119.872 0 120.838 0 C 121.804 0 122.628 0.341 123.309 1.023 C 123.991 1.704 124.332 2.542 124.332 3.537 C 124.332 4.474 123.991 5.284 123.309 5.965 C 122.628 6.647 121.804 6.988 120.838 6.988 C 119.872 6.988 119.048 6.647 118.367 5.965 C 117.685 5.284 117.344 4.474 117.344 3.537 Z" />
                  <path d="M 112.808 31.361 L 107.141 31.361 L 107.141 0.511 L 112.808 0.511 Z" />
                  <path d="M 101.85 0.511 L 101.85 27.568 C 101.85 28.96 101.907 30.225 102.02 31.361 L 96.609 31.361 C 96.467 30.651 96.396 29.841 96.396 28.932 C 95.913 29.813 95.146 30.523 94.095 31.063 C 93.072 31.602 91.879 31.872 90.516 31.872 C 87.533 31.872 85.076 30.835 83.144 28.762 C 81.241 26.66 80.289 24.018 80.289 20.836 C 80.289 17.74 81.227 15.141 83.101 13.039 C 85.005 10.936 87.419 9.885 90.345 9.885 C 93.356 9.885 95.331 10.752 96.268 12.485 L 96.268 0.511 Z M 85.999 20.836 C 85.999 22.683 86.482 24.146 87.448 25.225 C 88.414 26.276 89.663 26.802 91.197 26.802 C 92.703 26.802 93.939 26.262 94.904 25.182 C 95.87 24.103 96.353 22.64 96.353 20.794 C 96.353 18.976 95.87 17.555 94.904 16.533 C 93.939 15.482 92.703 14.956 91.197 14.956 C 89.692 14.956 88.442 15.482 87.448 16.533 C 86.482 17.584 85.999 19.018 85.999 20.836 Z" />
                  <path d="M 63.459 25.268 C 64.51 26.319 65.774 26.844 67.251 26.844 C 68.728 26.844 69.978 26.319 71.001 25.268 C 72.052 24.217 72.578 22.754 72.578 20.879 C 72.578 19.004 72.052 17.541 71.001 16.49 C 69.978 15.439 68.728 14.913 67.251 14.913 C 65.774 14.913 64.51 15.439 63.459 16.49 C 62.436 17.541 61.925 19.004 61.925 20.879 C 61.925 22.754 62.436 24.217 63.459 25.268 Z M 59.368 12.911 C 61.471 10.809 64.098 9.758 67.251 9.758 C 70.404 9.758 73.018 10.809 75.092 12.911 C 77.194 15.013 78.245 17.669 78.245 20.879 C 78.245 24.089 77.194 26.745 75.092 28.847 C 73.018 30.949 70.404 32 67.251 32 C 64.098 32 61.471 30.949 59.368 28.847 C 57.295 26.745 56.258 24.089 56.258 20.879 C 56.258 17.669 57.295 15.013 59.368 12.911 Z" />
                  <path d="M 39.428 25.268 C 40.479 26.319 41.743 26.844 43.22 26.844 C 44.697 26.844 45.947 26.319 46.97 25.268 C 48.021 24.217 48.546 22.754 48.546 20.879 C 48.546 19.004 48.021 17.541 46.97 16.49 C 45.947 15.439 44.697 14.913 43.22 14.913 C 41.743 14.913 40.479 15.439 39.428 16.49 C 38.405 17.541 37.894 19.004 37.894 20.879 C 37.894 22.754 38.405 24.217 39.428 25.268 Z M 35.337 12.911 C 37.439 10.809 40.067 9.758 43.22 9.758 C 46.373 9.758 48.987 10.809 51.06 12.911 C 53.162 15.013 54.213 17.669 54.213 20.879 C 54.213 24.089 53.162 26.745 51.06 28.847 C 48.987 30.949 46.373 32 43.22 32 C 40.067 32 37.439 30.949 35.337 28.847 C 33.264 26.745 32.227 24.089 32.227 20.879 C 32.227 17.669 33.264 15.013 35.337 12.911 Z" />
                  <path d="M 29.145 31.361 L 24.373 31.361 L 23.989 27.91 C 23.222 29.074 22.072 30.054 20.538 30.849 C 19.032 31.616 17.214 32 15.084 32 C 10.88 32 7.315 30.565 4.389 27.696 C 1.463 24.827 0 21.021 0 16.277 C 0 11.561 1.506 7.755 4.517 4.857 C 7.556 1.96 11.206 0.511 15.467 0.511 C 19.16 0.511 22.171 1.406 24.501 3.196 C 26.859 4.985 28.449 7.187 29.273 9.8 L 23.648 11.803 C 23.194 10.241 22.271 8.891 20.879 7.755 C 19.515 6.59 17.712 6.008 15.467 6.008 C 12.911 6.008 10.681 6.889 8.778 8.65 C 6.903 10.411 5.965 12.953 5.965 16.277 C 5.965 19.544 6.874 22.086 8.692 23.904 C 10.539 25.722 12.811 26.631 15.51 26.631 C 18.01 26.631 19.927 26.006 21.262 24.756 C 22.598 23.478 23.379 22.143 23.606 20.751 L 14.061 20.751 L 14.061 15.638 L 29.145 15.638 Z" />
                </g>
              </svg>
              <p style={{ fontSize: '16px', fontWeight: 400, color: 'rgb(107,114,128)', letterSpacing: '-0.01em', lineHeight: '22px', margin: 0 }}>
                Shop smarter. Save more. Stress less.
              </p>
            </div>
            {/* Right: links */}
            <div style={{ flex: isMobile ? 'none' : 1, display: 'flex', justifyContent: isMobile ? 'flex-start' : 'flex-end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <a href="/privacy" style={{ fontSize: '16px', fontWeight: 400, color: 'rgb(0,153,255)', textDecoration: 'none', letterSpacing: '-0.01em', lineHeight: '22px' }}>Privacy Policy</a>
                <a href="/terms" style={{ fontSize: '16px', fontWeight: 400, color: 'rgb(0,153,255)', textDecoration: 'none', letterSpacing: '-0.01em', lineHeight: '22px' }}>Terms of Use</a>
              </div>
            </div>
          </div>
          {/* Bottom divider + copyright */}
          <div style={{ borderTop: '1px solid rgb(229,231,235)', padding: '32px 0 14px', width: '100%' }}>
            <p style={{ fontSize: '14px', color: 'rgb(107,114,128)', letterSpacing: '-0.01em', lineHeight: '20px', margin: 0 }}>
              &copy; 2026 Goodlife AI, Inc. All rights reserved
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
