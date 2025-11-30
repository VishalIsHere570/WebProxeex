import { ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

/**
 * Home Page
 * Design: Dark gaming aesthetic with red accent color
 * - Hero section with featured game images
 * - Content sections with detailed information
 * - Features table with checkmarks
 * - Call-to-action buttons
 * - Newsletter signup
 * - Social media integration
 */
export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Featured Image */}
        <section className="container mx-auto px-4 py-8">
          <div className="relative rounded-lg overflow-hidden h-48 md:h-64 bg-secondary mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/50 to-orange-900/50 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  Best Game of the Year
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Game Cards */}
        <section className="container mx-auto px-4 py-8 space-y-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-lg overflow-hidden bg-card hover:shadow-lg transition">
              <div className="relative h-64 md:h-80 bg-secondary">
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/40 to-orange-900/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-2xl font-bold">Featured Game Image {item}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-center">Best Game of the Year</h3>
              </div>
            </div>
          ))}
        </section>

        {/* Main Content Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="space-y-8">
            {/* What is Astute Free Fire Proxy Server */}
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <span>🌐</span> What is Astute Free Fire Proxy Server?
              </h2>
              <p className="text-foreground mb-4 leading-relaxed">
                The <strong>Astute Proxy Server</strong> is a custom Free Fire environment that functions like a private VIP server. It's designed to let players:
              </p>
              <ul className="space-y-3 mb-6 ml-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">💎</span>
                  <span>Use <strong>unlimited diamonds & coins</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">👕</span>
                  <span>Equip <strong>all outfits & legendary bundles</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">🔫</span>
                  <span>Play with <strong>rare weapon skins</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">😄</span>
                  <span>Access <strong>every emote in-game</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-xl">🎯</span>
                  <span>Activate <strong>powerful skills without restrictions</strong></span>
                </li>
              </ul>
              <p className="text-foreground leading-relaxed">
                Since it runs as a <strong>proxy and not on Garena's official server</strong>, you're free to test anything — <strong>no ban risk and no login needed with your main ID</strong>.
              </p>
            </div>

            {/* How to Download Section */}
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <span>📥</span> How to Download & Install Astute Proxy Server on Android
              </h2>
              <p className="text-foreground mb-6">Follow this simple process to get started:</p>
              <ol className="space-y-4 ml-4">
                <li className="flex gap-3">
                  <span className="font-bold text-accent min-w-fit">1.</span>
                  <div>
                    <p className="font-bold">Visit the official Astute Proxy site</p>
                    <p className="text-muted-foreground">(Search "Astute FF Proxy Server APK" or use our direct link)</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent min-w-fit">2.</span>
                  <p className="font-bold">Download the Proxy APK file</p>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent min-w-fit">3.</span>
                  <div>
                    <p className="font-bold">Install the APK on your Android device</p>
                    <p className="text-muted-foreground">(Make sure to allow unknown sources in settings)</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent min-w-fit">4.</span>
                  <div>
                    <p className="font-bold">Open the app – you'll land inside a modded Free Fire lobby</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent min-w-fit">5.</span>
                  <p className="font-bold">Everything is already unlocked – just play and enjoy!</p>
                </li>
              </ol>
            </div>

            {/* Features Table */}
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <span>🎮</span> Key Features of Astute Free Fire Proxy
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border border-border">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="border border-border px-4 py-3 text-left font-bold">Feature</th>
                      <th className="border border-border px-4 py-3 text-left font-bold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> All Bundles
                      </td>
                      <td className="border border-border px-4 py-3">
                        From legendary to mythic outfits unlocked
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> Unlimited <span className="text-blue-400">💎</span>
                      </td>
                      <td className="border border-border px-4 py-3">
                        Get diamonds and coins for free
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> Emotes
                      </td>
                      <td className="border border-border px-4 py-3">
                        Use all emotes anytime
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> Weapon Skins
                      </td>
                      <td className="border border-border px-4 py-3">
                        Rare & upgraded guns available
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> No Root
                      </td>
                      <td className="border border-border px-4 py-3">
                        Fully works without rooting your Android
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> Anti-Ban
                      </td>
                      <td className="border border-border px-4 py-3">
                        Doesn't touch official servers – safe to use
                      </td>
                    </tr>
                    <tr className="hover:bg-card/50 transition">
                      <td className="border border-border px-4 py-3">
                        <span className="text-accent">✅</span> No Login
                      </td>
                      <td className="border border-border px-4 py-3">
                        Play as guest with full access
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Safety Section */}
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <span>🔒</span> Is it Safe?
              </h2>
              <p className="text-foreground mb-4">
                Absolutely — the <strong>Astute Proxy Server</strong>:
              </p>
              <ul className="space-y-2 ml-4 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-accent">•</span>
                  <span>Runs independently from your real Free Fire account</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">•</span>
                  <span>Does <strong>not require login or account details</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">•</span>
                  <span>Has <strong>anti-ban protection</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">•</span>
                  <span>Needs <strong>no root</strong> or third-party tools</span>
                </li>
              </ul>
              <p className="text-foreground">
                It's designed for testing and fun only, so your real account remains untouched and completely safe.
              </p>
            </div>

            {/* Bonus Section */}
            <div className="bg-secondary rounded-lg p-6 md:p-8">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <span>🎁</span> Bonus: Create Custom Proxy Player ID
              </h2>
              <p className="text-foreground mb-4">
                You can create a new <strong>custom player ID</strong> in the Astute Proxy Server, allowing you to try out every feature without any verification. This keeps your main ID safe while letting you enjoy full VIP access.
              </p>
            </div>

            {/* Final Thoughts */}
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <span>🚀</span> Final Thoughts
              </h2>
              <p className="text-foreground mb-6">
                The <strong>Astute Free Fire Proxy Server</strong> is the perfect tool for Free Fire players who want the ultimate experience — full bundles, skins, diamonds, and more — all unlocked and free. No root, no ban risk, all items unlocked instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded hover:opacity-90 transition">
                  ⬇️ Astute Beta App
                </button>
                <button className="px-6 py-3 bg-orange-600 text-white font-bold rounded hover:opacity-90 transition">
                  👁️ Watch Now
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded hover:opacity-90 transition">
                  🔗 Visit Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pagination Section */}
        <section className="container mx-auto px-4 py-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <a href="#" className="text-foreground hover:text-accent transition">
              &lt; OLDER
            </a>
            <span className="text-muted-foreground">
              Tags: <span className="bg-accent text-accent-foreground px-3 py-1 rounded">Free Fire</span>
            </span>
            <a href="#" className="text-foreground hover:text-accent transition">
              NEWER &gt;
            </a>
          </div>
        </section>

        {/* Related Posts Section */}
        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6">You may like these posts</h2>
          <div className="bg-secondary rounded-lg p-6 text-center text-muted-foreground">
            <p>Error: No results found</p>
          </div>
        </section>
      </main>

      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-accent text-accent-foreground rounded-lg flex items-center justify-center hover:opacity-90 transition shadow-lg"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
