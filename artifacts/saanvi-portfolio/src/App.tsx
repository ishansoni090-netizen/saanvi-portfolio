import { useEffect, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { SiteHeader, PortfolioSections } from '@/components/portfolio';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { FlaskConical } from 'lucide-react';

const queryClient = new QueryClient();

function Home() {
  useEffect(() => {
    document.title = 'Saanvi Singh | Biotechnology Student & Technology Enthusiast';
    const description = 'Personal portfolio of Saanvi Singh, a B.Tech Biotechnology student at Lovely Professional University exploring biotechnology, technology, and community engagement.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, []);

  return (
    <div className="portfolio-shell">
      <SiteHeader />
      <main>
        <PortfolioSections />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <span><FlaskConical size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Saanvi Singh · Biotechnology & technology</span>
          <a href="#home" data-testid="link-back-to-top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;