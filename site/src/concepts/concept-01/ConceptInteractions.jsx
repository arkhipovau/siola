'use client';

import { useEffect } from 'react';
import balanceCopy from './interactions/balanceCopy';
import mountDesktopMenu from './interactions/mountDesktopMenu';
import mountMotion from './interactions/mountMotion';
import mountProductDock from './interactions/mountProductDock';
import mountNavigation from './interactions/mountNavigation';
import mountOverlayMenu from './interactions/mountOverlayMenu';
import mountHighlights from './interactions/mountHighlights';
import mountSteps from './interactions/mountSteps';
import mountSafeguards from './interactions/mountSafeguards';
import mountPhilosophy from './interactions/mountPhilosophy';
import fitInvoiceStatus from './interactions/fitInvoiceStatus';
import styleProductPreviews from './interactions/styleProductPreviews';

export default function ConceptInteractions() {
  useEffect(() => {
    const page = document.getElementById('main');
    if (page.dataset.enhanced) return;
    page.dataset.enhanced = 'true';

    mountDesktopMenu();
    mountOverlayMenu();
    mountHighlights();
    mountSteps();
    mountSafeguards();
    styleProductPreviews();
    fitInvoiceStatus();
    balanceCopy();

    if (new URLSearchParams(location.search).get('lang') === 'ar') {
      import('./interactions/arabic').then(({ default: copy }) => {
        mountNavigation(copy);
        mountPhilosophy();
      });
    } else {
      mountNavigation();
      mountPhilosophy();
    }
  }, []);

  useEffect(mountMotion, []);
  useEffect(mountProductDock, []);

  return null;
}
