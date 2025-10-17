import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-light text-primary">
      <div className="container mx-auto px-4 py-8">
        <main className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">
              Product Management App
            </h1>
            <p className="text-lg text-primary/80">
              Built with Next.js 15, TypeScript, and Tailwind CSS
            </p>
          </div>

          {/* Color Palette Showcase */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Custom Color Palette
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Primary Color */}
              <div className="bg-primary text-light p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-3 border-2 border-light"></div>
                <h3 className="font-semibold">Primary</h3>
                <p className="text-sm opacity-90">#0D1821</p>
                <p className="text-xs opacity-75 mt-1">
                  Dark backgrounds, text
                </p>
              </div>

              {/* Light Color */}
              <div className="bg-light text-primary p-6 rounded-lg text-center border border-primary/20">
                <div className="w-16 h-16 bg-light rounded-full mx-auto mb-3 border-2 border-primary"></div>
                <h3 className="font-semibold">Light</h3>
                <p className="text-sm opacity-70">#EFF1F3</p>
                <p className="text-xs opacity-60 mt-1">Backgrounds, cards</p>
              </div>

              {/* Accent 1 */}
              <div className="bg-accent-1 text-light p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-accent-1 rounded-full mx-auto mb-3 border-2 border-light"></div>
                <h3 className="font-semibold">Accent 1</h3>
                <p className="text-sm opacity-90">#4E6E5D</p>
                <p className="text-xs opacity-75 mt-1">Buttons, links</p>
              </div>

              {/* Accent 2 */}
              <div className="bg-accent-2 text-light p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-accent-2 rounded-full mx-auto mb-3 border-2 border-light"></div>
                <h3 className="font-semibold">Accent 2</h3>
                <p className="text-sm opacity-90">#AD8A64</p>
                <p className="text-xs opacity-75 mt-1">Secondary actions</p>
              </div>

              {/* Accent 3 */}
              <div className="bg-accent-3 text-light p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-accent-3 rounded-full mx-auto mb-3 border-2 border-light"></div>
                <h3 className="font-semibold">Accent 3</h3>
                <p className="text-sm opacity-90">#A44A3F</p>
                <p className="text-xs opacity-75 mt-1">Delete, errors</p>
              </div>
            </div>
          </div>

          {/* Button Examples */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Button Variants
            </h2>
            <div className="flex flex-wrap gap-4">
              <button className="bg-accent-1 text-light px-6 py-3 rounded-lg font-medium hover:bg-accent-1/90 transition-colors">
                Primary Button
              </button>
              <button className="bg-accent-2 text-light px-6 py-3 rounded-lg font-medium hover:bg-accent-2/90 transition-colors">
                Secondary Button
              </button>
              <button className="bg-accent-3 text-light px-6 py-3 rounded-lg font-medium hover:bg-accent-3/90 transition-colors">
                Danger Button
              </button>
              <button className="bg-light text-primary px-6 py-3 rounded-lg font-medium border border-primary/20 hover:bg-primary/5 transition-colors">
                Outline Button
              </button>
            </div>
          </div>

          {/* Card Example */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Card Component
            </h2>
            <div className="bg-light border border-primary/10 rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-primary mb-2">
                Sample Product Card
              </h3>
              <p className="text-primary/80 mb-4">
                This demonstrates how the custom color palette will be used in
                product cards throughout the application.
              </p>
              <div className="flex gap-2">
                <span className="bg-accent-1 text-light px-3 py-1 rounded-full text-sm">
                  Electronics
                </span>
                <span className="bg-accent-2 text-light px-3 py-1 rounded-full text-sm">
                  Featured
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-primary text-light p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Next Steps</h2>
            <p className="mb-4 opacity-90">
              The custom color palette has been successfully configured. Ready
              to proceed with:
            </p>
            <ul className="list-disc list-inside space-y-2 opacity-90">
              <li>Redux Store Configuration</li>
              <li>Authentication Flow</li>
              <li>API Integration Layer</li>
              <li>Product Management Components</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
