'use client';

import { useEffect } from 'react';
import balanceCopy from './interactions/balanceCopy';
import mountCoverMenu from './interactions/mountCoverMenu';
import mountHeaderMenus from './interactions/mountHeaderMenus';
import mountMotion from './interactions/mountMotion';
import mountDashboardReveal from './interactions/mountDashboardReveal';
import mountNavigation from './interactions/mountNavigation';

export default function ConceptInteractions() {
  useEffect(() => {
    const unmountCover = mountCoverMenu();
    const unmountMenus = mountHeaderMenus();
    const unmountMotion = mountMotion();
    const unmountDashboard = mountDashboardReveal();
    let mounted = true;

    balanceCopy();
    if (new URLSearchParams(location.search).get('lang') === 'ar') {
      import('./interactions/arabic').then(({ default: copy }) => {
        if (mounted) mountNavigation(copy);
      });
    } else {
      mountNavigation();
    }

    return () => {
      mounted = false;
      unmountCover?.();
      unmountMenus();
      unmountMotion();
      unmountDashboard?.();
    };
  }, []);

  return null;
}
