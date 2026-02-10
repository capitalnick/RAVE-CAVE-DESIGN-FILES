import React from 'react';
import { Button, type ButtonType, type Platform } from './components/Button';
import { Input, type InputType, type InputState, type InputSize } from './components/Input';
import { Field } from './components/Field';
import { Chip } from './components/Chip';
import { Checkbox } from './components/Checkbox';
import { Radio } from './components/Radio';
import { Switch } from './components/Switch';
import { Badge } from './components/Badge';
import { Plus, ArrowRight, Trash2, Info, Search } from 'lucide-react';

const TYPES: ButtonType[] = ['Primary', 'Secondary', 'Tertiary', 'Destructive'];
const INPUT_TYPES: InputType[] = ['Text', 'Search', 'Textarea'];
const INPUT_STATES: InputState[] = ['Default', 'Focus', 'Error', 'Disabled'];
const INPUT_SIZES: InputSize[] = ['Mobile', 'Desktop'];
const PLATFORMS: Platform[] = ['Mobile', 'Desktop'];
const STATES = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF9] p-8 md:p-12 font-['Instrument_Sans']">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-[#0A0A0A] mb-2">RAVE CAVE — Button System</h1>
        <p className="text-[#A3A3A3]">
          Full implementation of the Rave Cave button set. 40 variants following Figma specification.
        </p>
      </header>

      <main className="space-y-20">
        {TYPES.map((type) => (
          <section key={type} className="space-y-8">
            <h2 className="text-xl font-bold text-[#0A0A0A] border-b border-[#E5E0D5] pb-4">
              {type} Button
            </h2>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              {PLATFORMS.map((platform) => (
                <div key={`${type}-${platform}`} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#A3A3A3]">
                      {platform} Variants
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-8 items-center bg-white p-6 rounded-xl border border-[#E5E0D5]">
                    {STATES.map((state) => (
                      <div key={state} className="flex flex-col items-center gap-4">
                        <span className="text-[11px] font-medium text-[#A3A3A3] uppercase">
                          {state}
                        </span>
                        <div className="h-20 flex items-center justify-center">
                          <Button 
                            variantType={type}
                            platform={platform}
                            label={type === 'Primary' ? 'CONFIRM' : (type === 'Destructive' ? 'DELETE' : 'Button')}
                            forceState={state}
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
          </section>
        ))}

        <section className="space-y-12">
          <header className="border-b border-[#E5E0D5] pb-4">
            <h2 className="text-2xl font-bold text-[#0A0A0A]">Input Component Set</h2>
            <p className="text-[#A3A3A3] mt-1">Single component set with 24 variants (Type × State × Size)</p>
          </header>

          {INPUT_TYPES.map((type) => (
            <div key={type} className="space-y-8">
              <h3 className="text-lg font-semibold text-[#0A0A0A] bg-[#F3EFE4] px-4 py-2 rounded-md inline-block">
                Type: {type}
              </h3>
              
              <div className="grid grid-cols-1 gap-12">
                {INPUT_SIZES.map((size) => (
                  <div key={`${type}-${size}`} className="space-y-4">
                    <h4 className="text-sm font-bold text-[#A3A3A3] uppercase tracking-widest px-1">
                      {size} Sizing
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-white p-8 rounded-xl border border-[#E5E0D5]">
                      {INPUT_STATES.map((state) => (
                        <div key={state} className="space-y-3">
                          <span className="text-[11px] font-bold text-[#A3A3A3] uppercase">{state}</span>
                          <Input 
                            typeVariant={type}
                            sizeVariant={size}
                            state={state}
                            placeholder={`Enter ${type.toLowerCase()}...`}
                            helperText={state === 'Error' ? "This is an error message" : undefined}
                            valueOverride={state === 'Disabled' ? "Locked value" : undefined}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-12">
          <header className="border-b border-[#E5E0D5] pb-4">
            <h2 className="text-2xl font-bold text-[#0A0A0A]">Field Wrapper (Composition)</h2>
            <p className="text-[#A3A3A3] mt-1">Composition component wrapping inputs with labels and messaging.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 bg-white p-10 rounded-xl border border-[#E5E0D5]">
            <Field 
              labelText="Full Name" 
              helperText="Enter your name as it appears on your ID"
              showHelper={true}
            >
              <Input placeholder="e.g. Rémy Martin" />
            </Field>

            <Field 
              labelText="Email Address" 
              errorText="Please enter a valid email address"
              showError={true}
            >
              <Input state="Error" placeholder="remy@ravecave.com" />
            </Field>

            <Field 
              labelText="Biography" 
              helperText="Briefly describe your wine collection"
            >
              <Input typeVariant="Textarea" placeholder="Start typing..." />
            </Field>

            <Field 
              labelText="Search Cellar" 
              showHelper={false}
            >
              <Input typeVariant="Search" placeholder="Search bottles..." />
            </Field>

            <Field 
              labelText="Disabled Field" 
              helperText="This field is currently locked"
            >
              <Input state="Disabled" valueOverride="Locked data" />
            </Field>

            <Field 
              labelText="Focus State Example" 
              helperText="Click to see focus ring"
            >
              <Input state="Focus" placeholder="Focus state active" />
            </Field>
          </div>
        </section>

        <section className="space-y-12">
          <header className="border-b border-[#E5E0D5] pb-4">
            <h2 className="text-2xl font-bold text-[#0A0A0A]">Selection & Filter Controls</h2>
            <p className="text-[#A3A3A3] mt-1">Chips, Checkboxes, Radios, and Switches.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Chips */}
            <div className="space-y-6 bg-white p-8 rounded-xl border border-[#E5E0D5]">
              <h3 className="text-sm font-bold text-[#A3A3A3] uppercase">Chips</h3>
              <div className="flex flex-wrap gap-4">
                <Chip label="All Wines" state="Selected" />
                <Chip label="Filter" />
                <Chip label="Red" variant="WineType" indicatorColor="#991B1B" />
                <Chip label="Ready" variant="Maturity" indicatorColor="#22C55E" />
                <Chip label="Disabled" state="Disabled" />
              </div>
            </div>

            {/* Selection Controls */}
            <div className="space-y-6 bg-white p-8 rounded-xl border border-[#E5E0D5]">
              <h3 className="text-sm font-bold text-[#A3A3A3] uppercase">Checkbox & Radio</h3>
              <div className="flex flex-col gap-4">
                <div className="flex gap-8">
                  <Checkbox label="Checked" variant="Checked" />
                  <Checkbox label="Unchecked" variant="Unchecked" />
                  <Checkbox label="Indeterminate" variant="Indeterminate" />
                  <Checkbox label="Disabled" variant="Disabled" />
                </div>
                <div className="flex gap-8">
                  <Radio label="Selected" variant="Selected" />
                  <Radio label="Unselected" variant="Unselected" />
                  <Radio label="Disabled" variant="Disabled" />
                </div>
              </div>
            </div>

            {/* Switch */}
            <div className="space-y-6 bg-white p-8 rounded-xl border border-[#E5E0D5]">
              <h3 className="text-sm font-bold text-[#A3A3A3] uppercase">Switch / Toggle</h3>
              <div className="flex gap-8">
                <Switch label="Active" variant="On" />
                <Switch label="Inactive" variant="Off" />
                <Switch label="Disabled" variant="Disabled" />
              </div>
            </div>

            {/* Badges */}
            <div className="space-y-6 bg-white p-8 rounded-xl border border-[#E5E0D5]">
              <h3 className="text-sm font-bold text-[#A3A3A3] uppercase">Indicators & Status Badges</h3>
              <div className="flex flex-wrap gap-4">
                <Badge label="New" tone="Accent" />
                <Badge label="In Stock" tone="Success" />
                <Badge label="Low" tone="Warning" />
                <Badge label="Empty" tone="Error" />
                <Badge label={124} typeVariant="Count" tone="Neutral" />
                <Badge label="95 pts" tone="Accent" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8 pb-20">
          <h2 className="text-xl font-bold text-[#0A0A0A] border-b border-[#E5E0D5] pb-4">
            Interactive Examples & Icons
          </h2>
          <div className="bg-white p-8 rounded-xl border border-[#E5E0D5] flex flex-wrap gap-8 items-center">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A3A3A3]">Leading Icon</p>
              <Button 
                label="SCAN A LABEL" 
                iconAsset={Plus} 
                iconPosition="Leading" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A3A3A3]">Trailing Icon</p>
              <Button 
                variantType="Secondary" 
                label="OPEN BOTTLE" 
                iconAsset={ArrowRight} 
                iconPosition="Trailing" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A3A3A3]">Tertiary Info</p>
              <Button 
                variantType="Tertiary" 
                label="Ask Rémy More" 
                iconAsset={ArrowRight} 
                iconPosition="Trailing" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A3A3A3]">Destructive Action</p>
              <Button 
                variantType="Destructive" 
                label="Clear Chat" 
                iconAsset={Trash2} 
                iconPosition="Leading" 
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#A3A3A3]">Mobile (Real Time)</p>
              <Button 
                platform="Mobile"
                label="SAVE CHANGES" 
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 pt-8 border-t border-[#E5E0D5] text-center text-[#A3A3A3] text-sm">
        <p>RAVE CAVE Design System v1.0.0 — Production Ready Web Implementation</p>
      </footer>
    </div>
  );
};

export default App;
