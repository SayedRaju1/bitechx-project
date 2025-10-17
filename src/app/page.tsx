import Link from "next/link";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";

export default function Home() {
  return (
    <div className="min-h-screen bg-light text-primary">
      <div className="container mx-auto px-4 py-8">
        <main className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">
              Product Management App
            </h1>
            <p className="text-lg text-primary/80">
              Built with Next.js 15, TypeScript, Redux Toolkit, and Tailwind CSS
            </p>
          </div>

          {/* Project Structure Overview */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Project Structure
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Types */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">Types</CardTitle>
                  <CardDescription>TypeScript definitions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• Product, Category, User types</li>
                    <li>• API response interfaces</li>
                    <li>• Form validation types</li>
                    <li>• Component prop types</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Redux Store */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">Redux Store</CardTitle>
                  <CardDescription>State management</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• Auth slice with JWT persistence</li>
                    <li>• RTK Query API slice</li>
                    <li>• Auto token injection</li>
                    <li>• Cache invalidation</li>
                  </ul>
                </CardContent>
              </Card>

              {/* API Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">API Services</CardTitle>
                  <CardDescription>Backend integration</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• Base URL: api.bitechx.com</li>
                    <li>• Product CRUD operations</li>
                    <li>• Category management</li>
                    <li>• Authentication endpoints</li>
                  </ul>
                </CardContent>
              </Card>

              {/* App Routes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">App Routes</CardTitle>
                  <CardDescription>Next.js 15 App Router</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• /login - Authentication</li>
                    <li>• /products - Product listing</li>
                    <li>• /products/[slug] - Product details</li>
                    <li>• /products/new - Create product</li>
                    <li>• /products/[slug]/edit - Edit product</li>
                  </ul>
                </CardContent>
              </Card>

              {/* UI Components */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">UI Components</CardTitle>
                  <CardDescription>Reusable components</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• Button, Input, Card</li>
                    <li>• LoadingSpinner, ErrorMessage</li>
                    <li>• Custom color variants</li>
                    <li>• Accessibility support</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Hooks */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-accent-1">Custom Hooks</CardTitle>
                  <CardDescription>React hooks</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-primary/80">
                    <li>• useAuth - Authentication</li>
                    <li>• useProducts - Product management</li>
                    <li>• useCategories - Category data</li>
                    <li>• useDebounce - Search optimization</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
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

          {/* Component Examples */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Component Examples
            </h2>
            <div className="space-y-6">
              {/* Button Examples */}
              <div>
                <h3 className="text-lg font-medium text-primary mb-3">
                  Buttons
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="danger">Danger Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button loading>Loading Button</Button>
                </div>
              </div>

              {/* Card Example */}
              <div>
                <h3 className="text-lg font-medium text-primary mb-3">
                  Card Component
                </h3>
                <Card>
                  <CardHeader>
                    <CardTitle>Sample Product Card</CardTitle>
                    <CardDescription>
                      This demonstrates the card component with custom styling
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-primary/80 mb-4">
                      This card showcases how the custom color palette is
                      applied to components throughout the application.
                    </p>
                    <div className="flex gap-2">
                      <span className="bg-accent-1 text-light px-3 py-1 rounded-full text-sm">
                        Electronics
                      </span>
                      <span className="bg-accent-2 text-light px-3 py-1 rounded-full text-sm">
                        Featured
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="bg-primary text-light p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Ready to Explore</h2>
            <p className="mb-6 opacity-90">
              The project structure is now set up. You can navigate to different
              sections to see the implementation in action.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login">
                <Button variant="primary" className="w-full sm:w-auto">
                  Try Login Form
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Products Listing
                </Button>
              </Link>
              <Link href="/products/new">
                <Button variant="outline" className="w-full sm:w-auto">
                  Create Product
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
