(() => {
  const page = new URL(location.href);
  const isArabic = page.searchParams.get('lang') === 'ar';
  const useLanguageIcon = document.currentScript?.hasAttribute('data-language-icon');

  function addLanguageLink(parent, before, variant) {
    const target = new URL(page);
    if (isArabic) target.searchParams.delete('lang');
    else target.searchParams.set('lang', 'ar');

    const link = document.createElement('a');
    link.className = 'concept-language concept-language--' + variant;
    link.href = target.pathname + target.search + target.hash;
    link.lang = isArabic ? 'en' : 'ar';
    link.dir = isArabic ? 'ltr' : 'rtl';
    const label = isArabic ? 'English' : 'العربية';
    const globe = document.querySelector('.hero-nav__globe svg');
    if (globe) {
      const icon = globe.cloneNode(true);
      icon.setAttribute('aria-hidden', 'true');
      link.setAttribute('aria-label', label);
      link.append(icon);
    } else if (useLanguageIcon) {
      link.setAttribute('aria-label', label);
      link.title = label;
      link.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
        '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>' +
        '</svg>';
    } else {
      link.textContent = label;
    }
    parent.insertBefore(link, before);
  }

  function translatePage() {
    const copy = window.siolaArabic;
    if (!copy) return;

    const translate = (text, context = '') => {
      const key = text.trim().replace(/\s+/gu, ' ');
      const translated = copy[context + key] ?? copy[key];
      return translated ? text.replace(text.trim(), () => translated) : text;
    };

    const textAttributes = ['aria-label', 'alt', 'title'];
    const labeledElements = textAttributes.map(attribute => `[${attribute}]`).join(',');
    const excluded = 'script, style, svg, .concept-language';

    function translateText(node) {
      if (!node.parentElement || !/[a-z]/i.test(node.data) || node.parentElement.closest(excluded)) return;
      const context = node.parentElement.closest('footer') ? 'Footer: ' : '';
      const translated = translate(node.data, context);
      if (translated !== node.data) node.data = translated;
    }

    function translateLabel(element, attribute) {
      const value = element.getAttribute(attribute);
      if (!value || element.closest(excluded)) return;
      const translated = translate(value);
      if (translated !== value) element.setAttribute(attribute, translated);
    }

    function translateTree(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        translateText(node);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE || node.closest(excluded)) return;
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) translateText(walker.currentNode);
      for (const element of [node, ...node.querySelectorAll(labeledElements)]) {
        for (const attribute of textAttributes) translateLabel(element, attribute);
      }
    }

    translateTree(document.body);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'attributes') translateLabel(record.target, record.attributeName);
        else if (record.type === 'characterData') translateText(record.target);
        else record.addedNodes.forEach(translateTree);
      }
    });
    observer.observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: textAttributes
    });

    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = document.title.replace(/Siola — Concept (\d+)/u, 'سيولا — التصور $1');
  }

  function mountNavigation() {
    const header = document.querySelector('header');
    const burger = header?.querySelector('.burger');
    const actions = burger?.previousElementSibling;
    if (!actions || header.querySelector('.concept-language')) return;

    // The mirrored header gets its button label from the original client bundle.
    header.querySelectorAll('a.btn[href="/contact?type=contractor"]').forEach(link => {
      const label = link.firstChild;
      if (label?.nodeType === Node.TEXT_NODE && label.data.trim() === 'Set up early payment') {
        label.data = 'Get started';
      }
    });
    addLanguageLink(actions, actions.firstChild, 'desktop');
    addLanguageLink(burger.parentElement, burger, 'mobile');
    if (isArabic) translatePage();
  }

  document.addEventListener('siola:concept-ready', mountNavigation);
  if (window.__siolaMotion) mountNavigation();
})();
