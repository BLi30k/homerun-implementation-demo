import React from 'react';

export function StylesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="mb-8">Style Guide</h1>

      {/* Colors Section */}
      <section className="mb-12">
        <h2 className="mb-4">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="bg-penn-blue h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Penn Blue</p>
            <p className="text-xs text-zinc">#011F5B</p>
          </div>
          <div>
            <div className="bg-penn-red h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Penn Red</p>
            <p className="text-xs text-zinc">#990000</p>
          </div>
          <div>
            <div className="bg-electric-mint h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Electric Mint</p>
            <p className="text-xs text-zinc">#2AD3B3</p>
          </div>
          <div>
            <div className="bg-slate h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Slate</p>
            <p className="text-xs text-zinc">#0F172A</p>
          </div>
          <div>
            <div className="bg-zinc h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Zinc</p>
            <p className="text-xs text-zinc">#3F3F46</p>
          </div>
          <div>
            <div className="bg-gray h-24 rounded-lg mb-2"></div>
            <p className="text-sm">Gray</p>
            <p className="text-xs text-zinc">#D4D4D8</p>
          </div>
          <div>
            <div className="bg-off-white h-24 rounded-lg border border-gray mb-2"></div>
            <p className="text-sm">Off-White</p>
            <p className="text-xs text-zinc">#F8FAFC</p>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="mb-12">
        <h2 className="mb-4">Typography</h2>
        <div className="space-y-6">
          <div>
            <h1>Heading 1 - Archivo Bold 32px</h1>
            <p className="text-xs text-zinc mt-1">Used for main page titles</p>
          </div>
          <div>
            <h2>Heading 2 - Archivo Bold 24px</h2>
            <p className="text-xs text-zinc mt-1">Used for section headings</p>
          </div>
          <div>
            <h3>Heading 3 - Archivo SemiBold 20px</h3>
            <p className="text-xs text-zinc mt-1">Used for subsection headings</p>
          </div>
          <div>
            <p>Body Text - Inter Regular 15px with 1.5 line height</p>
            <p className="text-xs text-zinc mt-1">Used for main content and descriptions</p>
          </div>
          <div>
            <p className="text-xs">Small Label - Inter Regular 12-13px with 1.4 line height</p>
            <p className="text-xs text-zinc mt-1">Used for captions and metadata</p>
          </div>
        </div>
      </section>

      {/* Icons Section */}
      <section className="mb-12">
        <h2 className="mb-4">Icons</h2>
        <p className="text-sm mb-4">Material Symbols Rounded</p>
        <div className="flex gap-8">
          <div className="flex flex-col items-center">
            <span className="material-symbols-rounded text-penn-blue">home</span>
            <p className="text-xs text-zinc mt-2">home</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-rounded text-penn-blue">mail</span>
            <p className="text-xs text-zinc mt-2">mail</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-rounded text-penn-blue">group</span>
            <p className="text-xs text-zinc mt-2">group</p>
          </div>
        </div>
      </section>

      {/* Buttons Section */}
      <section className="mb-12">
        <h2 className="mb-4">Buttons</h2>
        <div className="flex gap-4 flex-wrap">
          <button className="bg-electric-mint text-slate px-6 py-3 rounded-lg uppercase hover:opacity-90 transition-opacity">
            Primary CTA
          </button>
          <button className="bg-penn-blue text-white px-6 py-3 rounded-lg uppercase hover:opacity-90 transition-opacity">
            Secondary Button
          </button>
          <button className="border-2 border-penn-blue text-penn-blue px-6 py-3 rounded-lg uppercase hover:bg-penn-blue hover:text-white transition-colors">
            Outline Button
          </button>
        </div>
      </section>

      {/* Alerts Section */}
      <section>
        <h2 className="mb-4">Alerts & Badges</h2>
        <div className="space-y-4">
          <div className="bg-penn-red text-white px-4 py-3 rounded-lg flex items-center gap-2">
            <span className="material-symbols-rounded">error</span>
            <span>Alert notification using Penn Red</span>
          </div>
          <div className="bg-electric-mint text-slate px-4 py-3 rounded-lg flex items-center gap-2">
            <span className="material-symbols-rounded">check_circle</span>
            <span>Confirmation notification using Electric Mint</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-penn-red text-white px-3 py-1 rounded-full text-xs uppercase">Badge</span>
            <span className="bg-electric-mint text-slate px-3 py-1 rounded-full text-xs uppercase">Active</span>
          </div>
        </div>
      </section>
    </div>
  );
}
