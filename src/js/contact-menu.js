const contactPath = 'contact.html';
const seniorsPath = 'memories.html';
const currentPage = (location.pathname.split('/').pop() || '').toLowerCase();
const currentPageNorm = currentPage.replace(/\.html$/, '');
const onContactPage = ['contact', 'memories'].includes(currentPageNorm);

function links() {
  const group = document.createElement('div');
  group.className = 'contact-menu-links';
  for (const [path, name] of [
    [contactPath, 'Contact Us'],
    [seniorsPath, 'Our Seniors'],
  ]) {
    const link = document.createElement('a');
    link.href = path;
    if (currentPageNorm === path.replace(/\.html$/, '')) link.setAttribute('aria-current', 'page');
    const label = document.createElement('span');
    label.textContent = name;
    link.append(label);
    group.append(link);
  }
  return group;
}

function decorateToggle(toggle) {
  toggle.innerHTML = `<span>Contact Us</span>
    <svg class="contact-menu-chevron" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 6 4 4 4-4"/></svg>`;
}

function desktopMenu(nav) {
  const contact = nav.querySelector(`a[href="${contactPath}"]`);
  if (!contact) return;
  const seniors = nav.querySelector(`a[href="${seniorsPath}"]`);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = `${contact.className} contact-menu-toggle`.trim();
  trigger.classList.toggle('active', onContactPage);
  decorateToggle(trigger);
  const panel = links();
  panel.id = 'contact-nav-dropdown';
  panel.classList.add('contact-menu-popover');
  panel.popover = 'auto';
  trigger.popoverTargetElement = panel;
  trigger.setAttribute('aria-expanded', 'false');
  panel.addEventListener('beforetoggle', (event) => {
    const opening = event.newState === 'open';
    trigger.setAttribute('aria-expanded', String(opening));
    if (!opening) return;
    const { left, bottom } = trigger.getBoundingClientRect();
    const width = Math.min(248, window.innerWidth - 24);
    panel.style.left = `${Math.max(12, Math.min(left, window.innerWidth - width - 12))}px`;
    panel.style.top = `${Math.max(bottom, nav.getBoundingClientRect().bottom) + 12}px`;
  });
  window.addEventListener('resize', () => {
    if (panel.matches(':popover-open')) panel.hidePopover();
  });
  contact.replaceWith(trigger);
  if (seniors) {
    if (seniors.previousElementSibling?.classList.contains('nav-divider')) {
      seniors.previousElementSibling.remove();
    }
    (seniors.parentElement.tagName === 'LI' ? seniors.parentElement : seniors).remove();
  }
  document.body.append(panel);
}

function ensureMobileSeniors(nav) {
  const contact = nav.querySelector(`a[href="${contactPath}"]`);
  if (!contact || nav.querySelector(`a[href="${seniorsPath}"]`)) return;
  const seniors = document.createElement('a');
  seniors.href = seniorsPath;
  seniors.className = 'side-menu-link';
  seniors.dataset.nav = 'seniors';
  seniors.innerHTML = `
    <div class="side-link-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m2 10 10-5 10 5-10 5-10-5zm4 2v5c4 3 8 3 12 0v-5"/></svg>
    </div>
    <div class="side-link-info"><span class="side-link-title">OUR SENIORS</span></div>
    <span class="side-link-chevron" aria-hidden="true">›</span>`;
  contact.after(seniors);
}
const desktop = document.querySelector('nav#nav, nav.cosmic-nav-wheel, .bs-navbar nav');
const mobile = document.querySelector('nav.side-menu-links');
if (desktop) desktopMenu(desktop);
if (mobile) ensureMobileSeniors(mobile);

function homeNavHighlight() {
  const list = document.querySelector("#nav-links");
  const active = list?.querySelector("a.active");
  if (!active) return;
  const items = [...list.querySelectorAll(":scope > li > a, :scope > li > button")];
  let target = active;

  function moveTo(item) {
    if (!item || !list.clientWidth) return;
    const bounds = item.getBoundingClientRect();
    const track = list.getBoundingClientRect();
    const width = Math.min(bounds.width, list.scrollWidth);
    const left = Math.min(Math.max(0, bounds.left - track.left + list.scrollLeft), list.scrollWidth - width);
    list.style.setProperty("--home-nav-highlight-left", `${left}px`);
    list.style.setProperty("--home-nav-highlight-width", `${width}px`);
    list.classList.add("has-home-nav-highlight");
    target = item;
  }

  function showHover(item) {
    moveTo(item);
    list.classList.add("is-home-nav-hovering");
    list.classList.toggle("is-hovering-home-active", item === active);
  }

  function hideHover() {
    list.classList.remove("is-home-nav-hovering", "is-hovering-home-active");
  }

  for (const item of items) {
    item.addEventListener("pointerenter", () => showHover(item));
    item.addEventListener("focus", () => showHover(item));
  }
  list.addEventListener("pointerleave", hideHover);
  list.addEventListener("focusout", (event) => {
    if (!list.contains(event.relatedTarget)) hideHover();
  });
  moveTo(active);
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => moveTo(target));
    observer.observe(list);
    for (const item of items) observer.observe(item);
  }
  document.fonts?.ready.then(() => moveTo(target));
}

homeNavHighlight();