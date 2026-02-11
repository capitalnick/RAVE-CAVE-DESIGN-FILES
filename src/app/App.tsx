import React, { useState } from 'react';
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
  MonoLabel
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
  AlertCircle
} from 'lucide-react';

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
