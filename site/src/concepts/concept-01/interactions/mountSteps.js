export default function mountSteps() {
  const list = document.querySelector('[aria-labelledby="how-title"] ol');
  const intro = document.querySelector('#how-title + .type-lead');
  if (!list || !intro || list.classList.contains('c01-steps')) return;
  const panels = Array.from(list.children);
  const labels = ['Approval', 'Request', 'Payment'];
  const statuses = ['Approved', 'Early payment offer', 'Paid early'];
  if (panels.length !== labels.length) return;
  const tabs = document.createElement('div');
  tabs.className = 'c01-step-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-labelledby', 'how-title');

  const buttons = panels.map((panel, index) => {
    const [role, preview, title, description] = panel.children;
    const copy = document.createElement('div');
    copy.className = 'c01-step-copy';
    preview.classList.add('c01-step-preview');
    copy.append(role, title, description);
    panel.prepend(copy);

    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'c01-step-' + (index + 1);
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-label', labels[index]);
    button.textContent = labels[index];
    const peek = document.createElement('span');
    peek.className = 'c01-step-peek';
    peek.setAttribute('aria-hidden', 'true');
    const invoice = document.createElement('span');
    invoice.textContent = 'INV-0431';
    peek.append(invoice, statuses[index]);
    button.append(peek);
    panel.id = 'c01-step-panel-' + (index + 1);
    panel.removeAttribute('data-reveal');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.tabIndex = 0;
    button.setAttribute('aria-controls', panel.id);
    return button;
  });

  function selectStep(index, focus = false) {
    buttons.forEach((button, position) => {
      const selected = position === index;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      panels[position].dataset.active = String(selected);
      panels[position].inert = !selected;
    });
    if (focus) buttons[index].focus();
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectStep(index));
    button.addEventListener('keydown', event => {
      const rtl = getComputedStyle(tabs).direction === 'rtl';
      const count = buttons.length;
      const direction = rtl ? -1 : 1;
      const targets = {
        Home: 0,
        End: count - 1,
        ArrowRight: (index + direction + count) % count,
        ArrowLeft: (index - direction + count) % count
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      selectStep(targets[event.key], true);
    });
  });

  selectStep(0);
  list.classList.add('c01-steps');
  list.setAttribute('role', 'presentation');
  const prompt = document.createElement('span');
  prompt.className = 'c01-step-prompt';
  prompt.textContent = 'Follow one invoice through';
  const sequence = document.createElement('span');
  sequence.className = 'c01-step-sequence';
  sequence.setAttribute('role', 'presentation');
  sequence.append(buttons[0]);
  for (const button of buttons.slice(1)) {
    const arrow = document.createElement('span');
    arrow.className = 'c01-step-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    sequence.append(arrow, button);
  }
  tabs.append(prompt, sequence);
  intro.replaceWith(tabs);
}
