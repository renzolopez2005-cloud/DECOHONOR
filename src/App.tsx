/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LandingPage } from './landing';
import { WebPage } from './web';

type ActiveRoute = 'web' | 'landing';

const PAGE_META: Record<ActiveRoute, { title: string; description: string }> = {
  web: {
    title: 'Decohonor EIRL | Pintura, Melamine y Aluminio en Lima',
    description:
      'Especialistas en acabados de construcción en Lima: pintura, melamine y carpintería de aluminio con RUC 20543987949. Conoce servicios, guías y cotiza.',
  },
  landing: {
    title: 'Pintura de Interiores en Lima | Decohonor EIRL',
    description:
      'Cotiza pintura de interiores con Decohonor EIRL (RUC 20543987949). Acabados limpios, presupuestos claros y atención rápida. ¡Solicita tu cotización hoy!',
  },
};

function resolveRouteFromLocation(): ActiveRoute {
  if (typeof window === 'undefined') {
    return 'web';
  }
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  if (path.endsWith('/landing.html') || path.endsWith('/landing') || params.get('page') === 'landing') {
    return 'landing';
  }
  return 'web';
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(resolveRouteFromLocation);

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToLanding = (href: string) => {
    const queryIndex = href.indexOf('?');
    const query = queryIndex >= 0 ? href.slice(queryIndex) : '';
    const targetUrl = `/landing.html${query}`;
    window.history.pushState({}, '', targetUrl);
    setRoute('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToWeb = () => {
    window.history.pushState({}, '', '/');
    setRoute('web');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route === 'landing') {
    return <LandingPage onNavigateToWeb={navigateToWeb} />;
  }

  return <WebPage onNavigateToLanding={navigateToLanding} />;
}
