import "./globals.css";

export const metadata = {
  title: "Cloud Billing Dashboard",
  description: "AWS Cloud Billing Dashboard — Option 4 Warm Sand & Forest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground min-h-screen antialiased">
        <header className="bg-white border-b border-sand-border sticky top-0 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-forest rounded-xl text-yellow-200 flex items-center justify-center text-xl font-bold shadow-sm">
                ☁
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground leading-tight">
                  Cloud Billing Dashboard
                </h1>
                <p className="text-xs text-muted font-medium">December 2026 · ₹ INR</p>
              </div>
            </div>
            <div className="text-xs text-muted hidden sm:block">
              Last updated: 10 Dec 2026 · 14:32 UTC
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-muted border-t border-sand-border mt-8">
          Data source: AWS Cost Explorer API (Mock Data converted @ ₹83/USD) · Built with Next.js 14 &amp; Tailwind CSS
        </footer>
      </body>
    </html>
  );
}