import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { NavSidebar } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/components/NavSidebar';
import { HeroSection } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/components/HeroSection';
import { ShelfRow } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/components/ShelfRow';
import { ContinueCard } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/components/ContinueCard';
import { AvatarPreview } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/screens/ProfileForm';
import type { Meta, UserProfile } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/core/types';
import type { PosterPrefs } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/core/posterPrefs';
import { WebPlayerOverlay } from '/home/khooly/projects-i-made/FluxaMedia/fluxa/apps/desktop/src/components/WebPlayerOverlay';

type Variant = 'hero' | 'sources' | 'sync' | 'skip';

const sourceBase = () => {
  if (typeof document === 'undefined') return '/';
  const value = document.documentElement.dataset.base ?? '/';
  return value.endsWith('/') ? value : `${value}/`;
};

const media = (file: string) => `${sourceBase()}feature-media/${file}`;

const items = [
  { id: 'blender-big-buck-bunny', name: 'Big Buck Bunny', type: 'movie', year: 2008, poster: media('big-buck-bunny.webp'), watched: false, timeOffset: 210, duration: 596 },
];

const previewPosterPrefs: PosterPrefs = { layout: 'vertical', width: 116, height: 174, radius: 8, hideTitles: false, hoverPreview: false };

const noop = () => {};
const noopAsync = async () => {};

function DemoShell({ children, activeRoute = 'home' as const }: { children: React.ReactNode; activeRoute?: 'home' | 'library' | 'discover' | 'calendar' | 'settings' }) {
  const [route, setRoute] = useState(activeRoute);
  const profile = useMemo<UserProfile>(() => ({ id: 'demo-profile', name: 'Robert', color: '#E67700' }), []);

  return (
    <div className="fluxa-source-shell">
      <div className="fluxa-source-topbar">
        <div className="fluxa-source-brand"><span aria-hidden="true" />Fluxa</div>
        <div className="fluxa-source-top-actions"><span className="fluxa-source-search"><Search size={12} /> Search</span><span className="fluxa-source-library">Library</span><span className="fluxa-source-profile"><AvatarPreview profile={profile} size={24} circular />Robert <span aria-hidden="true">⌄</span></span></div>
      </div>
      <div className="fluxa-source-body">
        <div className="fluxa-source-nav"><NavSidebar activeRoute={route} onNavigate={setRoute} alwaysOpen routes={['home', 'library', 'discover', 'calendar', 'settings']} /></div>
        <main className="fluxa-source-content">{children}</main>
      </div>
    </div>
  );
}

function HomePreview() {
  const hero = {
    ...items[0],
    background: items[0].poster,
    description: 'A Blender Foundation open movie, available under Creative Commons Attribution 3.0.',
    genres: ['Animation', 'Comedy'],
  } as Meta;

  return (
    <DemoShell>
      <div className="fluxa-real-home-screen">
        <HeroSection meta={hero} onPlay={noop} onDetails={noop} onAddToWatchlist={noop} isActive autoSlide={false} autoplayTrailer={false} />
        <div className="fluxa-real-home-shelves"><ShelfRow title="Continue watching" items={items as Meta[]} posterPrefs={previewPosterPrefs} onItemClick={noop} onDispatch={noop} /></div>
      </div>
    </DemoShell>
  );
}

function SourcesPreview() {
  return <img className="fluxa-source-screenshot" src={`${sourceBase()}shots/addons.webp`} alt="Fluxa add-ons screen showing installed catalogue and subtitle add-ons" loading="lazy" />;
}

function SyncPreview() {
  return (
    <DemoShell activeRoute="library">
      <section className="fluxa-tracking-screen"><div className="fluxa-section-head"><h3>Continue watching</h3><span>Big Buck Bunny</span></div><div className="fluxa-continue-list"><ContinueCard meta={items[0] as Meta} isHorizontal artwork={items[0].poster} episodeLine="Movie · Big Buck Bunny" progressPercent={0.42} remainingFormat="minutes" progressDirection="ltr" dismissing={false} onClick={noop} onGoToDetails={noop} onStartOver={noop} onPlayManually={noop} onMarkWatched={noop} onDrop={noop} onDismissAnimationEnd={noop} onShowAbout={noop} /></div></section>
    </DemoShell>
  );
}

function SkipPreview() {
  const playerRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = playerRoot.current?.querySelector('video');
    if (!video) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => {
      if (document.hidden || motionPreference.matches) video.pause();
      else void video.play().catch(() => {});
    };
    updatePlayback();
    document.addEventListener('visibilitychange', updatePlayback);
    motionPreference.addEventListener('change', updatePlayback);
    return () => {
      video.pause();
      document.removeEventListener('visibilitychange', updatePlayback);
      motionPreference.removeEventListener('change', updatePlayback);
    };
  }, []);

  return <div ref={playerRoot} className="fluxa-real-player-preview"><WebPlayerOverlay url={media('big-buck-bunny-10s.mp4')} title="Big Buck Bunny" subtitles={[]} skipSegments={[{ type: 'intro', startTime: 0, endTime: 8 }]} onClose={noopAsync} onFirstFrame={noop} /></div>;
}

export default function FluxaSourcePreview({ variant = 'hero' }: { variant?: Variant }) {
  if (variant === 'sources') return <SourcesPreview />;
  if (variant === 'sync') return <SyncPreview />;
  if (variant === 'skip') return <SkipPreview />;
  return <HomePreview />;
}
