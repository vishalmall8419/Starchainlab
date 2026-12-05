import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const MarketingPage = lazy(() =>
  import('./pages/MarketingPage').then((m) => ({ default: m.MarketingPage }))
);
const CrmPage = lazy(() =>
  import('./pages/CrmPage').then((m) => ({ default: m.CrmPage }))
);
const MlmPage = lazy(() =>
  import('./pages/MlmPage').then((m) => ({ default: m.MlmPage }))
);
const SmartContractPage = lazy(() =>
  import('./pages/SmartContractPage').then((m) => ({ default: m.SmartContractPage }))
);
const AlgoBotPage = lazy(() =>
  import('./pages/AlgoBotPage').then((m) => ({ default: m.AlgoBotPage }))
);
const GamingPage = lazy(() =>
  import('./pages/GamingPage').then((m) => ({ default: m.GamingPage }))
);
const EcommercePage = lazy(() =>
  import('./pages/EcommercePage').then((m) => ({ default: m.EcommercePage }))
);

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/about') return '/about';
  if (path === '/marketing') return '/marketing';
  if (path === '/crm') return '/crm';
  if (path === '/mlm') return '/mlm';
  if (path === '/smart-contract') return '/smart-contract';
  if (path === '/algo-bot') return '/algo-bot';
  if (path === '/gaming') return '/gaming';
  if (path === '/e-commerce') return '/e-commerce';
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
    if (
      target === '/about' ||
      target === '/marketing' ||
      target === '/crm' ||
      target === '/mlm' ||
      target === '/smart-contract' ||
      target === '/algo-bot' ||
      target === '/gaming' ||
      target === '/e-commerce'
    ) {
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

  if (route === '/crm') {
    return (
      <Suspense fallback={null}>
        <CrmPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/mlm') {
    return (
      <Suspense fallback={null}>
        <MlmPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/smart-contract') {
    return (
      <Suspense fallback={null}>
        <SmartContractPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/algo-bot') {
    return (
      <Suspense fallback={null}>
        <AlgoBotPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/gaming') {
    return (
      <Suspense fallback={null}>
        <GamingPage onNavigate={handleRouteNavigate} />
      </Suspense>
    );
  }

  if (route === '/e-commerce') {
    return (
      <Suspense fallback={null}>
        <EcommercePage onNavigate={handleRouteNavigate} />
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
