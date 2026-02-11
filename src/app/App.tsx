import React, { useState, useRef, useEffect } from 'react';
import { 
  Button, 
  Input, 
  Field, 
  Chip, 
  Checkbox, 
  Radio, 
  Switch, 
  Badge, 
  IconButton, 
  ScanFAB,
  MaturityIndicator,
  WineTypeIndicator,
  Spinner,
  InlineLoader,
  SkeletonCard,
  Card,
  Row,
  Divider,
  Spacer,
  TabItem,
  IconLabel,
  Toast,
  RCToaster,
  showToast,
  InlineMessage,
  Heading,
  Body,
  Caption,
  MonoLabel,
  WineCard
} from './components';
import { 
  Plus, 
  ArrowRight, 
  Trash2, 
  Info, 
  Search, 
  Camera, 
  Settings, 
  User, 
  Bell, 
  Globe, 
  Sparkles, 
  Database,
  LayoutGrid,
  Activity,
  MessageCircle,
  Utensils,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Filter,
  SlidersHorizontal,
  ChevronRight,
  ChevronLeft,
  Edit2,
  Share,
  ChevronDown,
  Minus,
  Star,
  Maximize2,
  X,
  ExternalLink
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// --- Wine Detail Screen Sub-components ---
const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="border-t border-[var(--rc-border-subtle)]">
    <div className="h-[44px] flex items-center justify-between">
      <MonoLabel size="label" colour="tertiary" className="uppercase tracking-[0.08em]">{title}</MonoLabel>
      <ChevronDown className="w-4 h-4 text-[var(--rc-ink-tertiary)]" />
    </div>
    <div className="pt-[var(--rc-space-xl)] pb-[var(--rc-space-2xl)]">
      {children}
    </div>
  </div>
);

const KeyValueRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-baseline">
    <MonoLabel size="label" colour="tertiary" className="uppercase tracking-[0.08em]">{label}</MonoLabel>
    <Body size="body" colour="primary" className="font-medium">{value}</Body>
  </div>
);

const ActionBarContent: React.FC = () => (
  <div className="flex items-center justify-between w-full h-full">
    <div className="flex items-center gap-[var(--rc-space-md)]">
      <Chip 
        variant="Maturity" 
        state="Selected" 
        maturityValue="drink-now" 
        label="DRINK NOW" 
      />
      <div className="h-7 bg-[var(--rc-ink-primary)] px-2 rounded-[var(--rc-radius-md)] flex items-center gap-1.5">
        <span className="text-white font-['Satoshi'] font-black text-[13px] leading-none">4.2</span>
        <Star className="w-3 h-3 text-[var(--rc-accent-acid)] fill-current" />
      </div>
    </div>
    
    <div className="flex items-center gap-[var(--rc-space-lg)]">
      <div className="flex items-center gap-2">
        <button className="w-11 h-11 rounded-full bg-[var(--rc-surface-secondary)] flex items-center justify-center text-[var(--rc-ink-primary)] active:scale-90 transition-transform">
          <Minus className="w-4 h-4" />
        </button>
        <span className="font-['Satoshi'] font-black text-[17px] w-4 text-center select-none">3</span>
        <button className="w-11 h-11 rounded-full bg-[var(--rc-surface-secondary)] flex items-center justify-center text-[var(--rc-ink-primary)] active:scale-90 transition-transform">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="flex gap-[var(--rc-space-sm)]">
        <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-accent-pink)] active:scale-90 transition-transform">
          <Sparkles className="w-6 h-6" />
        </button>
        <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] active:scale-90 transition-transform">
          <Share className="w-6 h-6" />
        </button>
      </div>
    </div>
  </div>
);

// --- Wine Detail Screen Component ---
const WineDetailScreen: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrolledAmount, setScrolledAmount] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      setScrolledAmount(el.scrollTop);
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const actionBarOffset = 420; // Hero zone height
  const isPinned = scrolledAmount >= actionBarOffset;

  return (
    <div className="relative w-[390px] h-[844px] bg-[var(--rc-surface-tertiary)] overflow-hidden shadow-2xl rounded-[32px] border-[8px] border-black flex flex-col font-['Instrument_Sans'] scale-[0.85] origin-top md:scale-100">
      
      {/* Scrollable Container */}
      <div 
        ref={containerRef}
        className="absolute inset-0 overflow-y-auto scrollbar-hide pt-0"
      >
        {/* Hero Zone */}
        <div className="relative h-[420px] w-full shrink-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800" 
            alt="Wine Bottle"
            className="w-full h-full object-cover"
          />
          
          {/* Scrim */}
          <div 
            className="absolute inset-x-0 bottom-0 h-[60%] flex flex-col justify-end px-[var(--rc-space-xl)] pb-[var(--rc-space-xl)]"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(10, 0, 4, 0.4) 40%, rgba(10, 0, 4, 0.9))'
            }}
          >
            {/* Title Block */}
            <div className="flex flex-col gap-1">
              <MonoLabel size="label" colour="primary" uppercase={false} className="text-white opacity-100 tracking-widest">
                Torbreck
              </MonoLabel>
              <Heading scale="heading" className="text-white uppercase leading-tight">
                SHIRAZ WOODCUTTER'S
              </Heading>
              <div className="text-[56px] font-[var(--rc-font-display)] font-black text-[var(--rc-accent-pink)] leading-[1.0] tracking-[var(--rc-ls-vintage)] my-1">
                2019
              </div>
              <MonoLabel size="label" colour="primary" uppercase={false} className="text-white opacity-70 tracking-widest">
                Barossa Valley, Australia
              </MonoLabel>
            </div>
          </div>

          {/* Floating Buttons inside Hero */}
          <div className="absolute top-[52px] inset-x-0 px-[var(--rc-space-xl)] flex justify-between items-center z-[40]">
            <button className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-[var(--rc-space-md)]">
              <button className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
                <Edit2 className="w-5 h-5" />
              </button>
              <button className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
                <Share className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Bar (Flow) */}
        <div className={cn(
          "h-[56px] w-full bg-[var(--rc-surface-elevated)] border-y border-[var(--rc-border-subtle)] px-[var(--rc-space-xl)] flex items-center justify-between z-[30]",
          isPinned ? "invisible" : "visible"
        )}>
          <ActionBarContent />
        </div>

        {/* Data Sections */}
        <div className="bg-[var(--rc-surface-primary)] px-[var(--rc-space-xl)] min-h-[600px]">
          <DetailSection title="TASTING NOTES">
            <Body colour="secondary" className="leading-relaxed">
              Dark fruit, leather, subtle oak with a long peppery finish. Medium-full body with fine, grippy tannins.
            </Body>
          </DetailSection>

          <DetailSection title="PROVENANCE">
            <div className="space-y-[var(--rc-space-lg)]">
              <KeyValueRow label="PURCHASED" value="12 Mar 2023" />
              <KeyValueRow label="PRICE" value="$42" />
              <KeyValueRow label="SOURCE" value="Wine Direct" />
            </div>
          </DetailSection>

          <DetailSection title="DETAILS">
            <div className="space-y-[var(--rc-space-lg)]">
              <KeyValueRow label="APPELLATION" value="Barossa Valley" />
              <KeyValueRow label="CÉPAGE" value="Shiraz 100%" />
              <KeyValueRow label="DRINK FROM" value="2024" />
              <KeyValueRow label="DRINK UNTIL" value="2032" />
            </div>
          </DetailSection>

          <div className="mt-[var(--rc-space-2xl)] pb-[var(--rc-space-3xl)]">
            <button className="text-[var(--rc-type-body)] font-['Instrument_Sans'] text-[var(--rc-accent-pink)] font-medium hover:underline flex items-center gap-1">
              Ask Rémy about this wine →
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Action Bar Overlay */}
      <div className={cn(
        "absolute top-[44px] left-0 right-0 h-[56px] bg-[var(--rc-surface-elevated)] border-b border-[var(--rc-border-subtle)] px-[var(--rc-space-xl)] flex items-center justify-between z-[50] transition-transform duration-200",
        isPinned ? "translate-y-0" : "-translate-y-full"
      )}>
        <ActionBarContent />
      </div>

      {/* Status Bar (Pinned Top) */}
      <div className="absolute top-0 inset-x-0 h-[44px] flex items-center justify-between px-6 shrink-0 z-[100] pointer-events-none">
        <span className="text-[14px] font-semibold text-[var(--rc-ink-primary)]">9:41</span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-4 rounded-full border-1.5 border-[var(--rc-ink-primary)]" />
          <div className="w-4 h-4 rounded-sm border-1.5 border-[var(--rc-ink-primary)]" />
          <div className="w-6 h-3 rounded-xs border-1.5 border-[var(--rc-ink-primary)]" />
        </div>
      </div>

    </div>
  );
};

// --- Desktop Workspace Component ---
const DesktopWorkspace: React.FC = () => {
  const FILTER_CHIPS = [
    { label: 'ALL (47)', id: 'all' },
    { label: 'RED (28)', id: 'red' },
    { label: 'WHITE (12)', id: 'white' },
    { label: 'ROSÉ (4)', id: 'rose' },
    { label: 'SPARKLING (3)', id: 'sparkling' }
  ];

  const WINES = [
    {
      id: '1',
      producer: 'Penfolds',
      varietal: 'SHIRAZ',
      vintage: '2019',
      type: 'red' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '2',
      producer: 'Cloudy Bay',
      varietal: 'SAUVIGNON BLANC',
      vintage: '2022',
      type: 'white' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1760920193193-91dd96af7862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      isHovered: true
    },
    {
      id: '3',
      producer: 'Domaine Tempier',
      varietal: 'BANDOL ROSÉ',
      vintage: '2023',
      type: 'rosé' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1752426411025-733055426b50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '4',
      producer: 'Torbreck',
      varietal: 'GRENACHE',
      vintage: '2020',
      type: 'red' as const,
      maturity: 'hold' as const,
      image: 'https://images.unsplash.com/photo-1757313236346-d5d7ff5ffaab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      isSelected: true
    },
    {
      id: '5',
      producer: 'Château Margaux',
      varietal: 'CABERNET SAUVIGNON',
      vintage: '2005',
      type: 'red' as const,
      maturity: 'past-peak' as const,
      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '6',
      producer: 'Kumeu River',
      varietal: 'CHARDONNAY',
      vintage: '2021',
      type: 'white' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1760920193193-91dd96af7862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    }
  ];

  return (
    <div className="relative w-[1440px] h-[900px] bg-[var(--rc-surface-tertiary)] overflow-hidden shadow-2xl rounded-xl border border-[var(--rc-border-subtle)] flex scale-[0.45] origin-top-left xl:scale-[0.55] 2xl:scale-[0.65]">
      
      {/* Column 1: Left Rail (Collapsed) */}
      <div className="w-[64px] h-full bg-[var(--rc-surface-elevated)] border-r border-[var(--rc-border-subtle)] flex flex-col items-center py-6 shrink-0 z-[40]">
        {/* Logo Monogram */}
        <div className="w-10 h-10 bg-[var(--rc-surface-primary)] border border-[var(--rc-border-subtle)] rounded-[var(--rc-radius-md)] flex items-center justify-center font-['Satoshi'] font-black text-xs text-[var(--rc-ink-primary)] mb-8 select-none">
          RC
        </div>

        {/* Top Nav Group */}
        <div className="flex flex-col gap-4 items-center w-full">
          {/* Active Cellar Item */}
          <div className="relative w-full h-[48px] flex items-center justify-center bg-[var(--rc-surface-secondary)] group cursor-pointer transition-colors">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--rc-accent-pink)]" />
            <LayoutGrid className="w-6 h-6 text-[var(--rc-ink-primary)]" strokeWidth={2} />
          </div>
          
          {/* Inactive Items */}
          <div className="w-full h-[48px] flex items-center justify-center hover:bg-[var(--rc-surface-secondary)] group cursor-pointer transition-colors">
            <Activity className="w-6 h-6 text-[var(--rc-ink-tertiary)] group-hover:text-[var(--rc-ink-primary)] transition-colors" strokeWidth={1.5} />
          </div>
        </div>

        {/* Separator + Scan Button */}
        <div className="w-[40px] h-[1px] bg-[var(--rc-border-subtle)] my-2" />
        <button className="w-10 h-10 rounded-full bg-[var(--rc-accent-pink)] flex items-center justify-center text-white shadow-lg hover:scale-[1.05] transition-transform active:scale-95 duration-150">
          <Maximize2 className="w-5 h-5 rotate-45" />
        </button>
        <div className="w-[40px] h-[1px] bg-[var(--rc-border-subtle)] my-2" />

        {/* Bottom Nav Group */}
        <div className="flex flex-col gap-4 items-center w-full">
          <div className="w-full h-[48px] flex items-center justify-center hover:bg-[var(--rc-surface-secondary)] group cursor-pointer transition-colors">
            <Sparkles className="w-6 h-6 text-[var(--rc-ink-tertiary)] group-hover:text-[var(--rc-ink-primary)] transition-colors" strokeWidth={1.5} />
          </div>
          <div className="w-full h-[48px] flex items-center justify-center hover:bg-[var(--rc-surface-secondary)] group cursor-pointer transition-colors">
            <MessageCircle className="w-6 h-6 text-[var(--rc-ink-tertiary)] group-hover:text-[var(--rc-ink-primary)] transition-colors" strokeWidth={1.5} />
          </div>
        </div>

        {/* Footer Group */}
        <div className="mt-auto flex flex-col gap-4 items-center mb-2">
          <div className="w-full h-[48px] flex items-center justify-center hover:bg-[var(--rc-surface-secondary)] group cursor-pointer transition-colors">
            <Settings className="w-6 h-6 text-[var(--rc-ink-tertiary)] group-hover:text-[var(--rc-ink-primary)] transition-colors" strokeWidth={1.5} />
          </div>
          <div className="w-8 h-8 rounded-full bg-[var(--rc-surface-secondary)] border border-[var(--rc-border-subtle)] overflow-hidden flex items-center justify-center select-none shadow-sm">
            <span className="text-[10px] font-black text-[var(--rc-ink-primary)]">JD</span>
          </div>
        </div>
      </div>

      {/* Column 2: Main Content Area */}
      <div className="flex-1 h-full bg-[var(--rc-surface-tertiary)] flex flex-col overflow-hidden min-w-0">
        {/* Top Bar (56px) */}
        <div className="h-[56px] px-12 bg-[var(--rc-surface-primary)] border-b border-[var(--rc-border-subtle)] flex items-center justify-between shrink-0 z-[30]">
          <h2 className="text-[32px] font-[var(--rc-font-display)] font-black uppercase tracking-tight text-[var(--rc-ink-primary)]">CELLAR</h2>
          <div className="flex items-center gap-2">
            <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors">
              <Search className="w-8 h-8" strokeWidth={1.5} />
            </button>
            <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors">
              <SlidersHorizontal className="w-8 h-8" strokeWidth={1.5} />
            </button>
            <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors">
              <Filter className="w-8 h-8" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scroll Content Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-12">
          {/* Filter Chip Bar (Wrapped Row) */}
          <div className="px-12 py-6 flex flex-wrap gap-2">
            {FILTER_CHIPS.map((chip, idx) => (
              <button
                key={chip.id}
                className={cn(
                  "h-[32px] px-[var(--rc-space-xl)] rounded-full border transition-all duration-200 uppercase text-[var(--rc-type-label)] font-[var(--rc-font-mono)] tracking-[0.08em] whitespace-nowrap",
                  idx === 0 
                    ? "bg-[var(--rc-ink-primary)] text-[var(--rc-surface-primary)] border-transparent font-bold"
                    : "bg-[var(--rc-surface-primary)] text-[var(--rc-ink-primary)] border-[var(--rc-border-subtle)] hover:bg-[var(--rc-surface-secondary)]"
                )}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Grid Area */}
          <div className="px-12 grid grid-cols-3 gap-[var(--rc-space-2xl)]">
            {WINES.map((wine) => (
              <WineCard 
                key={wine.id}
                wine={wine}
                className={cn(
                  "w-full transition-all duration-300",
                  wine.isHovered && "translate-y-[-2px] shadow-[var(--rc-shadow-elevated)]",
                  wine.isSelected && "bg-[var(--rc-surface-secondary)]"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Column 3: Right Detail Panel (640px) */}
      <div className="w-[640px] h-full bg-[var(--rc-surface-elevated)] border-l border-[var(--rc-border-subtle)] shadow-[var(--rc-shadow-sheet)] flex flex-col shrink-0 z-[50]">
        {/* Panel Header */}
        <div className="h-[44px] px-6 flex items-center justify-between shrink-0">
          <button className="flex items-center gap-2 text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors group">
            <X className="w-8 h-8" />
            <MonoLabel size="label" colour="tertiary" className="group-hover:text-[var(--rc-ink-primary)]">CLOSE</MonoLabel>
          </button>
          <button className="flex items-center gap-2 text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors group">
             <MonoLabel size="label" colour="tertiary" className="group-hover:text-[var(--rc-ink-primary)]">EXPAND</MonoLabel>
             <ExternalLink className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {/* Hero Zone Desktop (320px) */}
          <div className="relative h-[320px] w-full bg-[var(--rc-surface-recessed)] flex items-center justify-center">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800" 
              alt="Wine Bottle Detail"
              className="h-full object-contain"
            />
            {/* Scrim */}
            <div 
              className="absolute inset-x-0 bottom-0 h-[40%]"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(10, 0, 4, 0.1) 40%, rgba(10, 0, 4, 0.45))'
              }}
            />
          </div>

          {/* Title Block Below Hero */}
          <div className="px-6 pt-4 flex flex-col gap-1">
            <MonoLabel size="label" colour="tertiary" uppercase={false} className="tracking-widest">
              Torbreck
            </MonoLabel>
            <Heading scale="heading" className="text-[var(--rc-ink-primary)] uppercase leading-tight font-black">
              SHIRAZ WOODCUTTER'S
            </Heading>
            <div className="text-[72px] font-[var(--rc-font-display)] font-black text-[var(--rc-accent-pink)] leading-[1.0] tracking-[var(--rc-ls-vintage)] my-1">
              2019
            </div>
            <MonoLabel size="label" colour="tertiary" uppercase={false} className="tracking-widest">
              Barossa Valley, Australia
            </MonoLabel>
          </div>

          {/* Sticky Action Bar Panel */}
          <div className="sticky top-0 h-[56px] w-full bg-[var(--rc-surface-elevated)] border-y border-[var(--rc-border-subtle)] px-6 flex items-center justify-between z-[20] mt-6">
            <ActionBarContent />
          </div>

          {/* Data Sections */}
          <div className="px-6">
            <DetailSection title="TASTING NOTES">
              <Body colour="secondary" className="text-[16px] leading-relaxed">
                Dark fruit, leather, subtle oak with a long peppery finish. Medium-full body with fine, grippy tannins.
              </Body>
            </DetailSection>

            <DetailSection title="PROVENANCE">
              <div className="space-y-[var(--rc-space-lg)]">
                <KeyValueRow label="PURCHASED" value="12 Mar 2023" />
                <KeyValueRow label="PRICE" value="$42" />
                <KeyValueRow label="SOURCE" value="Wine Direct" />
              </div>
            </DetailSection>

            <DetailSection title="DETAILS">
              <div className="space-y-[var(--rc-space-lg)]">
                <KeyValueRow label="APPELLATION" value="Barossa Valley" />
                <KeyValueRow label="CÉPAGE" value="Shiraz 100%" />
                <KeyValueRow label="DRINK FROM" value="2024" />
                <KeyValueRow label="DRINK UNTIL" value="2032" />
              </div>
            </DetailSection>

            <div className="mt-6 pb-12">
              <button className="text-[16px] font-['Instrument_Sans'] text-[var(--rc-accent-pink)] font-medium hover:underline flex items-center gap-1">
                Ask Rémy about this wine →
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

// --- Cellar Grid Screen Component ---
const CellarGridScreen: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      setScrolled(el.scrollTop > 10);
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const FILTER_CHIPS = [
    { label: 'ALL (47)', id: 'all' },
    { label: 'RED (28)', id: 'red' },
    { label: 'WHITE (12)', id: 'white' },
    { label: 'ROSÉ (4)', id: 'rose' },
    { label: 'SPARKLING (3)', id: 'sparkling' }
  ];

  const WINES = [
    {
      id: '1',
      producer: 'Penfolds',
      varietal: 'SHIRAZ',
      vintage: '2019',
      type: 'red' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '2',
      producer: 'Cloudy Bay',
      varietal: 'SAUVIGNON BLANC',
      vintage: '2022',
      type: 'white' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1760920193193-91dd96af7862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '3',
      producer: 'Torbreck',
      varietal: 'GRENACHE',
      vintage: '2020',
      type: 'red' as const,
      maturity: 'hold' as const,
      image: 'https://images.unsplash.com/photo-1757313236346-d5d7ff5ffaab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '4',
      producer: 'Domaine Tempier',
      varietal: 'BANDOL ROSÉ',
      vintage: '2023',
      type: 'rosé' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1752426411025-733055426b50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '5',
      producer: 'Château Margaux',
      varietal: 'CABERNET SAUVIGNON',
      vintage: '2005',
      type: 'red' as const,
      maturity: 'past-peak' as const,
      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    },
    {
      id: '6',
      producer: 'Leeuwin Estate',
      varietal: 'CHARDONNAY',
      vintage: '2021',
      type: 'white' as const,
      maturity: 'drink-now' as const,
      image: 'https://images.unsplash.com/photo-1760920193193-91dd96af7862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    }
  ];

  return (
    <div className="relative w-[390px] h-[844px] bg-[var(--rc-surface-tertiary)] overflow-hidden shadow-2xl rounded-[32px] border-[8px] border-black flex flex-col font-['Instrument_Sans'] scale-[0.85] origin-top md:scale-100">
      
      {/* Status Bar */}
      <div className="h-[44px] flex items-center justify-between px-6 shrink-0 z-50">
        <span className="text-[14px] font-semibold text-[var(--rc-ink-primary)]">9:41</span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-4 rounded-full border-1.5 border-[var(--rc-ink-primary)]" />
          <div className="w-4 h-4 rounded-sm border-1.5 border-[var(--rc-ink-primary)]" />
          <div className="w-6 h-3 rounded-xs border-1.5 border-[var(--rc-ink-primary)]" />
        </div>
      </div>

      {/* Header */}
      <motion.header 
        className={cn(
          "sticky top-0 h-[44px] flex items-center justify-between px-[var(--rc-space-xl)] z-[30] transition-all duration-300",
          scrolled ? "bg-[var(--rc-surface-primary)]/85 backdrop-blur-md shadow-sm" : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-[var(--rc-space-md)]">
          <div className="w-7 h-7 rounded-full overflow-hidden bg-[var(--rc-surface-secondary)] border border-[var(--rc-border-subtle)] flex items-center justify-center select-none">
            <span className="text-[10px] font-bold text-[var(--rc-ink-secondary)]">JD</span>
          </div>
          <motion.h1 
            initial={false}
            animate={{ scale: scrolled ? 0.95 : 1 }}
            className="text-[var(--rc-type-subhead)] font-[var(--rc-font-display)] font-black uppercase tracking-tight text-[var(--rc-ink-primary)]"
          >
            CELLAR
          </motion.h1>
        </div>

        <div className="flex items-center gap-[var(--rc-space-sm)]">
          <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors active:scale-95">
            <Search className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors active:scale-95">
            <Filter className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors active:scale-95">
            <SlidersHorizontal className="w-6 h-6" strokeWidth={1.5} />
          </button>
          <button className="w-11 h-11 flex items-center justify-center text-[var(--rc-ink-tertiary)] hover:text-[var(--rc-ink-primary)] transition-colors active:scale-95">
            <Settings className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      {/* Scroll Content */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto scrollbar-hide pb-[88px]"
      >
        {/* Filter Chip Bar */}
        <div className={cn(
          "sticky top-0 z-[20] flex items-center h-[48px] overflow-x-auto scrollbar-hide bg-[var(--rc-surface-tertiary)] transition-colors duration-300",
          scrolled && "bg-[var(--rc-surface-primary)]/85 backdrop-blur-md"
        )}>
          <div className="flex items-center gap-[var(--rc-space-md)] px-[var(--rc-space-xl)] whitespace-nowrap">
            {FILTER_CHIPS.map((chip, idx) => (
              <button
                key={chip.id}
                className={cn(
                  "h-[32px] px-[var(--rc-space-lg)] rounded-full border transition-all duration-200 uppercase text-[var(--rc-type-label)] font-[var(--rc-font-mono)] tracking-[0.08em]",
                  idx === 0 
                    ? "bg-[var(--rc-ink-primary)] text-[var(--rc-surface-primary)] border-transparent font-bold"
                    : "bg-[var(--rc-surface-primary)] text-[var(--rc-ink-primary)] border-[var(--rc-border-subtle)]"
                )}
              >
                {chip.label}
              </button>
            ))}
            <div className="w-4 shrink-0" />
          </div>
        </div>

        {/* Grid Area */}
        <div className="px-[var(--rc-space-xl)] mt-[var(--rc-space-lg)] grid grid-cols-2 gap-[var(--rc-space-lg)]">
          {WINES.map((wine) => (
            <WineCard 
              key={wine.id}
              wine={wine}
              className="w-full"
            />
          ))}
          {/* Scroll hint row */}
          <WineCard 
            wine={{ ...WINES[0], id: 'hint-1' }}
            className="w-full opacity-30"
          />
          <WineCard 
            wine={{ ...WINES[1], id: 'hint-2' }}
            className="w-full opacity-30"
          />
        </div>
      </div>

      {/* Tab Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[88px] flex flex-col z-[40]">
        <div className="h-[1px] bg-[var(--rc-border-subtle)] w-full" />
        <div className="relative flex-1 bg-[var(--rc-surface-elevated)] flex items-end pb-[32px]">
          <div className="w-full h-[56px] flex items-center justify-around px-2">
            <TabItem 
              icon={<LayoutGrid className="w-6 h-6" />}
              iconFilled={<LayoutGrid className="w-6 h-6 fill-current" />}
              label="CELLAR"
              state="active"
              className="flex-1"
            />
            <TabItem 
              icon={<Activity className="w-6 h-6" />}
              iconFilled={<Activity className="w-6 h-6 fill-current" />}
              label="PULSE"
              state="inactive"
              className="flex-1"
            />
            <div className="flex-1 flex justify-center relative">
              <div className="absolute -top-[28px]">
                <ScanFAB className="shadow-[var(--rc-shadow-elevated)]" />
              </div>
            </div>
            <TabItem 
              icon={<Sparkles className="w-6 h-6" />}
              iconFilled={<Sparkles className="w-6 h-6 fill-current" />}
              label="RECOM"
              state="inactive"
              className="flex-1"
            />
            <TabItem 
              icon={<MessageCircle className="w-6 h-6" />}
              iconFilled={<MessageCircle className="w-6 h-6 fill-current" />}
              label="RÉMY"
              state="inactive"
              className="flex-1"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

const TYPES = ['Primary', 'Secondary', 'Tertiary', 'Destructive'] as const;
const INPUT_TYPES = ['Text', 'Search', 'Textarea'] as const;
const INPUT_STATES = ['Default', 'Focus', 'Error', 'Disabled'] as const;
const INPUT_SIZES = ['Mobile', 'Desktop'] as const;
const PLATFORMS = ['Mobile', 'Desktop'] as const;
const STATES = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;

const App: React.FC = () => {
  const [showInlines, setShowInlines] = useState(true);

  return (
    <div className="min-h-screen bg-[#FAFAF9] p-8 md:p-12 font-['Instrument_Sans']">
      <RCToaster />
      <header className="mb-12 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] mb-2 uppercase tracking-tight">RAVE CAVE — Design System</h1>
          <p className="text-[var(--rc-ink-ghost)] font-['Space_Mono',monospace] uppercase text-xs tracking-widest">
            Production Ready Framework v1.2.0 • Zero Hard-coded Values
          </p>
        </div>
        <div className="flex gap-4">
          <IconButton icon={Settings} aria-label="Settings" />
          <IconButton icon={Camera} aria-label="Camera" />
        </div>
      </header>

      <main className="space-y-20 relative">
        {/* NEW SECTION: Desktop Workspace */}
        <section className="space-y-8">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Screen Implementation: Desktop Workspace</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Three-Column Professional Layout (1440×900 Workspace)</p>
          </header>
          
          <div className="bg-[var(--rc-surface-secondary)] p-12 rounded-2xl border border-[var(--rc-border-subtle)] overflow-hidden h-[540px] md:h-[640px] xl:h-[740px]">
            <DesktopWorkspace />
          </div>
        </section>

        {/* NEW SECTION: Wine Detail Screen */}
        <section className="space-y-8">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Screen Implementation: Wine Detail</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Full-screen Push Interface (No Tab Bar)</p>
          </header>
          
          <div className="bg-[var(--rc-surface-secondary)] p-12 rounded-2xl border border-[var(--rc-border-subtle)] flex justify-center overflow-hidden">
            <WineDetailScreen />
          </div>
        </section>

        {/* NEW SECTION: Cellar Grid Screen */}
        <section className="space-y-8">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Screen Implementation: Cellar Grid</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Primary Home Interface (390×844 Mobile Frame)</p>
          </header>
          
          <div className="bg-[var(--rc-surface-secondary)] p-12 rounded-2xl border border-[var(--rc-border-subtle)] flex justify-center overflow-hidden">
            <CellarGridScreen />
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] border-b border-[var(--rc-border-subtle)] pb-4 uppercase tracking-tight">
            Button Component Set
          </h2>
          
          <div className="space-y-12">
            {TYPES.map((type) => (
              <div key={type} className="space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--rc-ink-ghost)] font-['Space_Mono',monospace]">
                  {type} Type
                </h3>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                  {PLATFORMS.map((platform) => (
                    <div key={`${type}-${platform}`} className="space-y-4">
                      <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em]">
                        {platform} Platform
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 items-center bg-white p-8 rounded-xl border border-[var(--rc-border-subtle)]">
                        {STATES.map((state) => (
                          <div key={state} className="flex flex-col items-center gap-4">
                            <span className="text-[9px] font-bold text-[var(--rc-ink-ghost)] uppercase font-['Space_Mono',monospace]">
                              {state}
                            </span>
                            <div className="flex items-center justify-center">
                              <Button 
                                variantType={type as any}
                                platform={platform as any}
                                label={type === 'Primary' ? 'CONFIRM' : (type === 'Destructive' ? 'DELETE' : 'BUTTON')}
                                forceState={state as any}
                                iconAsset={type === 'Destructive' ? Trash2 : (type === 'Tertiary' ? ArrowRight : undefined)}
                                iconPosition={type === 'Destructive' ? 'Leading' : (type === 'Tertiary' ? 'Trailing' : 'None')}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Input Component Set</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Type × State × Size Variants</p>
          </header>

          <div className="space-y-16">
            {INPUT_TYPES.map((type) => (
              <div key={type} className="space-y-8">
                <h3 className="text-xs font-bold text-[var(--rc-ink-primary)] bg-[var(--rc-accent-acid)] px-3 py-1.5 rounded-sm inline-block font-['Space_Mono',monospace] uppercase tracking-wider">
                  Type: {type}
                </h3>
                
                <div className="grid grid-cols-1 gap-12">
                  {INPUT_SIZES.map((size) => (
                    <div key={`${type}-${size}`} className="space-y-4">
                      <h4 className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em]">
                        {size} Sizing
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 bg-white p-8 rounded-xl border border-[var(--rc-border-subtle)]">
                        {INPUT_STATES.map((state) => (
                          <div key={state} className="space-y-3">
                            <span className="text-[9px] font-bold text-[var(--rc-ink-ghost)] uppercase font-['Space_Mono',monospace]">{state}</span>
                            <Input 
                              typeVariant={type as any}
                              sizeVariant={size as any}
                              state={state as any}
                              placeholder={`Enter ${type.toLowerCase()}...`}
                              helperText={state === 'Error' ? "Validation message" : undefined}
                              valueOverride={state === 'Disabled' ? "Locked value" : (state === 'Focus' ? "Interactive state" : "")}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Composition & Messaging</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Field Wrapper Pattern</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
            <Field labelText="Full Name" helperText="Enter your name as it appears on your ID">
              <Input placeholder="e.g. Rémy Martin" />
            </Field>

            <Field labelText="Email Address" errorText="Please enter a valid email address" showError={true}>
              <Input placeholder="remy@ravecave.com" />
            </Field>

            <Field labelText="Biography" helperText="Briefly describe your wine collection">
              <Input typeVariant="Textarea" placeholder="Start typing..." />
            </Field>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Main Product Primitives</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Wine Cards — Scannable Data Containers</p>
          </header>

          <div className="space-y-12">
            <div>
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace] mb-8">Mobile Grid Variants (2-Column Context)</p>
              <div className="grid grid-cols-2 gap-4 max-w-sm">
                <WineCard 
                  wine={{
                    id: '1',
                    producer: 'Penfolds',
                    varietal: 'SHIRAZ',
                    vintage: '2019',
                    type: 'red',
                    maturity: 'drink-now',
                    image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                  }} 
                />
                <WineCard 
                  wine={{
                    id: '2',
                    producer: 'Cloudy Bay',
                    varietal: 'SAUVIGNON BLANC',
                    vintage: '2022',
                    type: 'white',
                    maturity: 'drink-now',
                    image: 'https://images.unsplash.com/photo-1760920193193-91dd96af7862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                  }} 
                />
                <WineCard 
                  wine={{
                    id: '3',
                    producer: 'Domaine Tempier',
                    varietal: 'BANDOL ROSÉ',
                    vintage: '2023',
                    type: 'rosé',
                    maturity: 'hold',
                    image: 'https://images.unsplash.com/photo-1752426411025-733055426b50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                  }} 
                />
                <WineCard 
                  wine={{
                    id: '4',
                    producer: 'Château Margaux',
                    varietal: 'CABERNET SAUVIGNON',
                    vintage: '2005',
                    type: 'red',
                    maturity: 'past-peak',
                    image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                  }} 
                />
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace] mb-8">Desktop Hover State</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-4">
                  <p className="text-[9px] font-bold text-[var(--rc-ink-ghost)] uppercase font-['Space_Mono',monospace]">Default</p>
                  <WineCard 
                    wine={{
                      id: '5',
                      producer: 'Penfolds',
                      varietal: 'SHIRAZ',
                      vintage: '2019',
                      type: 'red',
                      maturity: 'drink-now',
                      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                    }} 
                  />
                </div>
                <div className="space-y-4">
                  <p className="text-[9px] font-bold text-[var(--rc-accent-pink)] uppercase font-['Space_Mono',monospace]">Hover Interaction</p>
                  <WineCard 
                    className="md:translate-y-[-2px] md:shadow-[var(--rc-card-shadow-hover)]"
                    wine={{
                      id: '6',
                      producer: 'Penfolds',
                      varietal: 'SHIRAZ',
                      vintage: '2019',
                      type: 'red',
                      maturity: 'drink-now',
                      image: 'https://images.unsplash.com/photo-1702776095064-da8ece066c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
                    }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Typography Wrapper Set</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Enforced Font × Scale × Color Combinations</p>
          </header>

          <div className="space-y-16">
            {/* Heading Showcase */}
            <div className="space-y-8">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Display / Satoshi Black</p>
              <div className="bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)] space-y-8">
                <div className="flex items-end gap-6">
                  <Heading scale="hero" colour="primary">247</Heading>
                  <MonoLabel size="label" className="mb-4">Hero Stat</MonoLabel>
                </div>
                <div className="flex items-end gap-6">
                  <Heading scale="vintage" colour="accent-pink">2019</Heading>
                  <MonoLabel size="label" className="mb-2">Vintage Display</MonoLabel>
                </div>
                <Heading scale="title">Cellar Overview</Heading>
                <Heading scale="heading">Penfolds Bin 389 Cabernet Shiraz</Heading>
                <Heading scale="subhead" colour="secondary">Regional Profile: Barossa Valley</Heading>
              </div>
            </div>

            {/* Body Showcase */}
            <div className="space-y-8">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Body / Instrument Sans</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
                <div className="space-y-4">
                  <Body weight="medium">Tasting Note (Medium)</Body>
                  <Body colour="secondary">
                    Dark fruit, leather, subtle oak with a long peppery finish. The tannins are firm but well-integrated, promising excellent aging potential over the next decade.
                  </Body>
                </div>
                <div className="space-y-4">
                  <Caption weight="medium" colour="primary">Description Caption (Medium)</Caption>
                  <Caption>
                    Hand-harvested from low-yielding vines. Aged for 18 months in American oak hogsheads (30% new). This vintage is widely considered a benchmark for the region.
                  </Caption>
                  <Body size="caption" colour="accent-pink" className="cursor-pointer hover:underline">
                    Ask Rémy about this wine →
                  </Body>
                </div>
              </div>
            </div>

            {/* MonoLabel Showcase */}
            <div className="space-y-8">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Metadata / Space Mono</p>
              <div className="bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)] space-y-8">
                <div className="flex flex-wrap gap-8">
                  <div className="space-y-2">
                    <MonoLabel size="label" weight="bold">SECTION HEADER</MonoLabel>
                    <MonoLabel size="label" colour="accent-acid">SUCCESS STATE</MonoLabel>
                  </div>
                  <div className="space-y-2">
                    <MonoLabel size="micro" colour="ghost">TIMESTAMP</MonoLabel>
                    <MonoLabel size="label" colour="accent-pink">BRAND LABEL</MonoLabel>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[var(--rc-surface-secondary)] text-center py-4 rounded-lg">
                    <MonoLabel size="label" colour="tertiary" as="dt">APPELLATION</MonoLabel>
                    <Body size="body" weight="medium">BAROSSA</Body>
                  </div>
                  <div className="bg-[var(--rc-surface-secondary)] text-center py-4 rounded-lg">
                    <MonoLabel size="label" colour="tertiary" as="dt">PRODUCER</MonoLabel>
                    <Body size="body" weight="medium">PENFOLDS</Body>
                  </div>
                  <div className="bg-[var(--rc-surface-secondary)] text-center py-4 rounded-lg">
                    <MonoLabel size="label" colour="tertiary" as="dt">ALCOHOL</MonoLabel>
                    <Body size="body" weight="medium">14.5%</Body>
                  </div>
                  <div className="bg-[var(--rc-surface-secondary)] text-center py-4 rounded-lg">
                    <MonoLabel size="label" colour="tertiary" as="dt">BOTTLES</MonoLabel>
                    <Body size="body" weight="medium">12</Body>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Feedback & Messaging</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Transient Toasts & Contextual Inline Messages</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Toasts Showcase */}
            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Trigger System Toasts</p>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variantType="Secondary" 
                  label="INFO TOAST" 
                  onClick={() => showToast({ 
                    message: "Tasting note updated", 
                    tone: "neutral",
                    actionLabel: "UNDO" 
                  })} 
                />
                <Button 
                  variantType="Secondary" 
                  label="SUCCESS TOAST" 
                  onClick={() => showToast({ 
                    message: "Penfolds Shiraz 2019 added", 
                    tone: "success",
                    actionLabel: "VIEW" 
                  })} 
                />
                <Button 
                  variantType="Secondary" 
                  label="WARNING TOAST" 
                  onClick={() => showToast({ 
                    message: "Offline — showing cached data", 
                    tone: "warning" 
                  })} 
                />
                <Button 
                  variantType="Tertiary" 
                  label="ERROR TOAST" 
                  onClick={() => showToast({ 
                    message: "Couldn't sync — check connection", 
                    tone: "error",
                    actionLabel: "RETRY" 
                  })} 
                />
              </div>
              <div className="pt-6 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace] mb-4">Static Preview</p>
                <Toast 
                  message="Example persistent notification" 
                  tone="neutral" 
                  actionLabel="ACTION" 
                  className="static translate-y-0 opacity-100" 
                />
              </div>
            </div>

            {/* Inline Messages Showcase */}
            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <div className="flex justify-between items-center">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Inline Contextual Feedback</p>
                <button 
                  onClick={() => setShowInlines(!showInlines)}
                  className="text-[10px] font-bold text-[var(--rc-accent-pink)] uppercase tracking-wider"
                >
                  {showInlines ? 'HIDE ALL' : 'SHOW ALL'}
                </button>
              </div>
              
              <div className="space-y-4">
                {showInlines && (
                  <>
                    <InlineMessage 
                      tone="info" 
                      message="Rémy couldn't confirm this field" 
                      secondaryMessage="Review and correct if needed" 
                    />
                    <InlineMessage 
                      tone="warning" 
                      message="A similar bottle may already be in your cellar" 
                      secondaryMessage="Tap to compare" 
                    />
                    <InlineMessage 
                      tone="error" 
                      message="Enter a year between 1900 and 2026" 
                      animate={false}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Navigation Primitives</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Tabs, Rails, and Icon-Label Pairs</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mobile Tab Bar Context */}
            <div className="space-y-8 bg-[var(--rc-surface-secondary)] p-8 rounded-xl border border-[var(--rc-border-subtle)]">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Mobile Tab Bar Preview</p>
              <div className="bg-[var(--rc-surface-elevated)] border border-[var(--rc-border-subtle)] rounded-lg overflow-hidden flex items-stretch">
                <TabItem 
                  icon={<LayoutGrid className="w-6 h-6" />} 
                  iconFilled={<LayoutGrid className="w-6 h-6 fill-current" />} 
                  label="CELLAR" 
                  state="active" 
                />
                <TabItem 
                  icon={<Activity className="w-6 h-6" />} 
                  iconFilled={<Activity className="w-6 h-6 fill-current" />} 
                  label="PULSE" 
                  state="inactive" 
                />
                <div className="flex-1 flex items-center justify-center">
                  <ScanFAB size="mobile" />
                </div>
                <TabItem 
                  icon={<Sparkles className="w-6 h-6" />} 
                  iconFilled={<Sparkles className="w-6 h-6 fill-current" />} 
                  label="RECOMMEND" 
                  state="inactive" 
                />
                <TabItem 
                  icon={<MessageCircle className="w-6 h-6" />} 
                  iconFilled={<MessageCircle className="w-6 h-6 fill-current" />} 
                  label="RÉMY" 
                  state="disabled" 
                />
              </div>
            </div>

            {/* Desktop Rail Context */}
            <div className="space-y-8 bg-[var(--rc-surface-secondary)] p-8 rounded-xl border border-[var(--rc-border-subtle)]">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Desktop Rail Preview (Expanded)</p>
              <div className="bg-[var(--rc-surface-elevated)] border border-[var(--rc-border-subtle)] rounded-lg overflow-hidden w-[240px] flex flex-col">
                <TabItem 
                  icon={<LayoutGrid className="w-6 h-6" />} 
                  iconFilled={<LayoutGrid className="w-6 h-6 fill-current" />} 
                  label="Cellar" 
                  context="rail-expanded"
                  state="active" 
                />
                <TabItem 
                  icon={<Activity className="w-6 h-6" />} 
                  iconFilled={<Activity className="w-6 h-6 fill-current" />} 
                  label="Pulse" 
                  context="rail-expanded"
                  state="inactive" 
                />
                <TabItem 
                  icon={<Sparkles className="w-6 h-6" />} 
                  iconFilled={<Sparkles className="w-6 h-6 fill-current" />} 
                  label="Recommend" 
                  context="rail-expanded"
                  state="inactive" 
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
            <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Composable Icon Labels</p>
            <div className="flex flex-wrap items-end gap-12">
              <IconLabel 
                icon={<Utensils className="w-8 h-8" />} 
                label="Large Satoshi" 
                size="lg" 
                emphasis="primary" 
              />
              <IconLabel 
                icon={<Settings className="w-6 h-6" />} 
                label="Standard Instrument" 
                size="md" 
                emphasis="secondary" 
                layout="horizontal"
              />
              <IconLabel 
                icon={<Info className="w-4 h-4" />} 
                label="Micro Space Mono" 
                size="sm" 
                emphasis="muted" 
              />
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Layout Primitives</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Card Shells, Rows, and Structural Dividers</p>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
            {/* Cards & Elevation */}
            <div className="space-y-8">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Surfaces & Elevation</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card elevation="raised" padding="standard" onClick={() => {}} className="cursor-pointer">
                  <div className="flex flex-col gap-2">
                    <span className="font-bold text-[var(--rc-ink-primary)]">Raised Card</span>
                    <p className="text-sm text-[var(--rc-ink-tertiary)]">standard padding + raised elevation. Lifts on hover (desktop).</p>
                  </div>
                </Card>
                <Card elevation="flat" padding="compact" className="bg-[var(--rc-surface-secondary)]">
                  <div className="flex flex-col gap-2">
                    <span className="font-bold text-[var(--rc-ink-primary)]">Flat Card</span>
                    <p className="text-sm text-[var(--rc-ink-tertiary)]">compact padding + flat elevation. Used inside sheets.</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Settings Rows */}
            <div className="space-y-8">
              <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Layout Rows</p>
              <div className="bg-white rounded-[var(--rc-radius-md)] border border-[var(--rc-border-subtle)] overflow-hidden">
                <Row 
                  leadingIcon={<User className="w-5 h-5" />} 
                  title="Account Settings" 
                  subtitle="Manage your profile and data" 
                  trailingAction="chevron"
                  onClick={() => {}}
                />
                <Row 
                  leadingIcon={<Bell className="w-5 h-5" />} 
                  title="Notifications" 
                  trailingAction="switch"
                  switchChecked={true}
                />
                <Row 
                  leadingIcon={<Globe className="w-5 h-5" />} 
                  title="Region" 
                  trailingAction="value"
                  trailingValue="France"
                  onClick={() => {}}
                  divider={false}
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Dividers & Spacers</p>
            <div className="bg-white p-8 rounded-xl border border-[var(--rc-border-subtle)] flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span>Section One</span>
                <Divider orientation="vertical" className="h-4" />
                <span>Section Two</span>
                <Divider orientation="vertical" weight="emphasised" className="h-4" />
                <span>Section Three</span>
              </div>
              <Divider weight="subtle" />
              <div className="h-10 bg-[var(--rc-surface-secondary)] flex items-center px-4 rounded">
                Item with Spacer
                <Spacer direction="horizontal" size="xl" />
                Next Item
              </div>
              <Divider weight="emphasised" />
              <span>Section with Emphasised Divider</span>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Indicators & Loading</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Maturity, Wine Type, and Shimmer States</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Indicators */}
            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Maturity Icons</p>
                <div className="flex gap-8">
                  <MaturityIndicator maturity="drink-now" />
                  <MaturityIndicator maturity="hold" />
                  <MaturityIndicator maturity="past-peak" />
                  <MaturityIndicator maturity="drink-now" disabled />
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Wine Type (Pill)</p>
                <div className="flex flex-wrap gap-3">
                  <WineTypeIndicator wineType="red" format="pill" />
                  <WineTypeIndicator wineType="white" format="pill" />
                  <WineTypeIndicator wineType="sparkling" format="pill" />
                  <WineTypeIndicator wineType="rose" format="pill" />
                  <WineTypeIndicator wineType="dessert" format="pill" />
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Wine Type (Dot)</p>
                <div className="flex gap-6">
                  <WineTypeIndicator wineType="red" format="dot" />
                  <WineTypeIndicator wineType="white" format="dot" />
                  <WineTypeIndicator wineType="sparkling" format="dot" />
                  <WineTypeIndicator wineType="dessert" format="dot" />
                </div>
              </div>
            </div>

            {/* Loading States */}
            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Spinners & Dot Loaders</p>
                <div className="flex items-center gap-8">
                  <Spinner size="sm" />
                  <Spinner size="md" />
                  <Spinner size="lg" />
                  <InlineLoader />
                  <InlineLoader variant="on-pink" />
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Skeleton Card</p>
                <div className="grid grid-cols-2 gap-4">
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[var(--rc-border-subtle)] pb-4">
            <h2 className="text-2xl font-black font-['Satoshi',sans-serif] text-[var(--rc-ink-primary)] uppercase tracking-tight">Selection & Status</h2>
            <p className="text-[var(--rc-ink-ghost)] mt-1 font-['Space_Mono',monospace] text-xs uppercase tracking-widest">Interactive Controls & Metadata Badges</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Chips & Filters</p>
                <div className="flex flex-wrap gap-4">
                  <Chip label="All Wines" state="Selected" />
                  <Chip label="Filter" />
                  <Chip label="Red" variant="WineType" indicatorColor="var(--rc-accent-pink)" />
                  <Chip label="Drink Now" variant="Maturity" state="Selected" maturityValue="drink-now" />
                  <Chip label="Hold" variant="Maturity" state="Selected" maturityValue="hold" />
                  <Chip label="Past Peak" variant="Maturity" state="Selected" maturityValue="past-peak" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Controls</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Checkbox label="Select Bottle" variant="Checked" />
                    <Checkbox label="Disabled Item" variant="Disabled" />
                  </div>
                  <div className="space-y-4">
                    <Radio label="Standard View" variant="Selected" />
                    <Radio label="Compact View" variant="Unselected" />
                  </div>
                </div>
                <div className="pt-4">
                  <Switch label="Auto-detect Labels" variant="On" />
                </div>
              </div>
            </div>

            <div className="space-y-8 bg-white p-10 rounded-xl border border-[var(--rc-border-subtle)]">
              <div className="space-y-6">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Status Badges</p>
                <div className="flex flex-wrap gap-4">
                  <Badge label="New" tone="Accent" />
                  <Badge label="In Stock" tone="Success" />
                  <Badge label="Low" tone="Warning" />
                  <Badge label="Empty" tone="Error" />
                  <Badge label={12} typeVariant="Count" tone="Neutral" />
                  <Badge label={102} typeVariant="Count" tone="Accent" />
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--rc-border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--rc-ink-ghost)] uppercase tracking-[0.2em] font-['Space_Mono',monospace]">Rating (Satoshi Black)</p>
                <div className="flex gap-4">
                  <Badge label="95 PTS" typeVariant="Rating" />
                  <Badge label="88 PTS" typeVariant="Rating" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scan FAB (Phase 3.2) */}
        <div className="fixed bottom-12 right-12 z-50">
          <ScanFAB />
        </div>
      </main>

      <footer className="mt-24 pt-10 border-t border-[var(--rc-border-subtle)] text-center">
        <p className="text-[var(--rc-ink-ghost)] font-['Space_Mono',monospace] text-[10px] uppercase tracking-[0.4em]">
          RAVE CAVE — Design System v1.2.0 • Build 2026.02.11
        </p>
      </footer>
    </div>
  );
};

export default App;
