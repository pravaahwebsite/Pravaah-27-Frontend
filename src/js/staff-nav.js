const roles = new Set(["admin", "superadmin", "superaccount", "scanner"]);

export function setupStaffNavigation() {
  const links = [];

  function mount(container, className, wrapperTag) {
    if (!container) return;
    const wrapper = document.createElement(wrapperTag);
    wrapper.className = "staff-nav-item";
    wrapper.setAttribute("aria-hidden", "true");
    const link = document.createElement("a");
    link.href = "dashboard.html";
    link.className = className;
    link.textContent = "Dashboard";
    link.tabIndex = -1;
    if (location.pathname.endsWith("/dashboard.html")) link.setAttribute("aria-current", "page");
    wrapper.append(link);
    container.append(wrapper);
    links.push({ wrapper, link });
  }

  mount(document.querySelector("#nav-links"), "", "li");
  mount(document.querySelector(".nav-wheel-track"), "nav-item", "div");
  mount(document.querySelector(".bs-nav-links"), "", "li");
  mount(document.querySelector(".side-menu-links"), "side-menu-link", "div");

  let previouslyAllowed = false;
  return (account) => {
    const allowed = roles.has(account?.role);
    document.body.classList.toggle("staff-nav-expanded", allowed);
    for (const { wrapper, link } of links) {
      wrapper.classList.toggle("is-visible", allowed);
      wrapper.setAttribute("aria-hidden", String(!allowed));
      link.tabIndex = allowed ? 0 : -1;
      if (allowed && link.hasAttribute("aria-current")) {
        wrapper.parentElement.querySelectorAll(".active").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      }
    }
    if (allowed !== previouslyAllowed) {
      previouslyAllowed = allowed;
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }
  };
}
