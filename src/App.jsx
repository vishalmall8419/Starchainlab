import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const MarketingPage = lazy(() =>
  import('./pages/MarketingPage').then((m) => ({ default: m.MarketingPage }))
);

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/about') return '/about';
  if (path === '/marketing') return '/marketing';
  return '/';
}

function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onPop = () => setRoute(getRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleRouteNavigate = useCallback((e, target) => {
    if (!target) return;
    if (target === '/about' || target === '/marketing') {
      e.preventDefault();
      window.history.pushState({}, '', target);
      setRoute(target);
      return;
    }
    if (target === '/' || target.startsWith('#')) {
      e.preventDefault();
      window.history.pushState({}, '', target === '/' ? '/' : `/${target}`);
      setRoute('/');
      if (target.startsWith('#') && target.length > 1) {
        setTimeout(() => {
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, []);

  if (route === '/about') {
    return (
      <Suspense fallback={null}>
        <AboutPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/marketing') {
    return (
      <Suspense fallback={null}>
        <MarketingPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  return (
    <HomePage
      onNavigateRoute={(path) => {
        window.history.pushState({}, '', path);
        setRoute(path);
      }}
    />
  );
}

export default App;
