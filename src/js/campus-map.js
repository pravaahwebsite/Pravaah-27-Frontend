/* PRAVAAH campus map: full-screen map (window.CampusMap) and event popup (window.CampusMapPopup).
   Needs Leaflet, then campus-data/places.js, campus.js, event-locations.js, loaded before this file. */
(function () {
  "use strict";
  if (typeof L === "undefined" || typeof PLACES === "undefined") return;

  const OSM = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const STYLES = ["holo", "neon", "solar"];
  const LOC = typeof EVENT_LOCATIONS !== "undefined" ? EVENT_LOCATIONS : {};
  const HAS_CAMPUS = typeof CAMPUS !== "undefined";
  // Testing helper: add ?cmlive=tech-1,cult-1 to the page address to force those events to show as live.
  const demo = (new URLSearchParams(location.search).get("cmlive") || "").split(",");

  const place = (id) => PLACES.find((p) => p.id === id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const getStyle = () => { try { const s = localStorage.getItem("cm-style"); if (STYLES.includes(s)) return s; } catch (e) {} return "holo"; };

  function isLive(id) {
    if (demo.includes(id)) return true;
    const l = LOC[id];
    if (!l || !l.start || !l.end) return false;
    const now = Date.now();
    return new Date(l.start) <= now && now < new Date(l.end);
  }
  const liveAt = (venue) => Object.keys(LOC).filter((id) => LOC[id].venue === venue && isLive(id)).map((id) => LOC[id].name || id);

  function haversine(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  const glyphs = {
    academic: "M2 9l10-6 10 6H2zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20",
    hostels: "M3 19V5m0 10h18v4M4 10h6v5m0-6h8q3 0 3 3v3",
    food: "M4 3v6q3 4 6 0V3M7 3v18M19 21V3q-5 3-5 11h5",
    medical: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    stage: "M8 7a4 4 0 0 1 8 0v4a4 4 0 0 1-8 0zM5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8",
    sports: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2v20M5 5q8 7 0 14M19 5q-8 7 0 14",
    gate: "M3 21V5h18v16M3 9h18M7 21V9m10 0v12M2 21h6m8 0h6",
    venue: "M12 2l3 6.5 7 .8-5.2 5 1.4 7-6.2-3.5-6.2 3.5 1.4-7-5.2-5 7-.8z",
    atm: "M2 5h20v14H2zM2 10h20M6 15h4",
    walk: "M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 0 1 15 4ZM5 13l2-4 5-2 4 5 4 1m-8-6-2 8 5 2 2 5m-7-7-2 4-4 3",
    bolt: "M14 2L4 14h7l-1 8 10-12h-7z",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
    fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    all: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    clear: "M6 6l12 12M18 6L6 18",
    locate: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M12 11v2"
  };
  const symbols = {
    "health-center": "medical", "main-gate": "gate", auditorium: "stage", "community-centre": "stage",
    "hockey-ground": "sports", "football-ground": "sports", "bb-court": "sports", atm: "atm"
  };
  const svg = key => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key]}"/></svg>`;

  function pinIcon(p, selected, live, index) {
    const icon = svg(symbols[p.id] || p.category);
    const pin = `<div class="pin cat-${p.category}${selected ? " sel" : ""}${live ? " live" : ""}"><span>${icon}</span></div>${live ? `<b class="bolt">${svg("bolt")}</b>` : ""}`;
    return L.divIcon({
      className: "", iconSize: [34, 34], iconAnchor: [17, index == null ? 41 : 34],
      html: index == null ? `<div class="pinwrap">${pin}</div>`
        : `<div class="pinwrap" style="--i:${index}"><div class="cm-detail${selected ? " cm-picked" : ""}${live ? " cm-ongoing" : ""}"><div class="cm-symbol${selected ? " cm-selected" : ""}">${pin}</div><span class="cm-place-name" aria-hidden="true">${esc(p.name)}</span>${live ? '<small class="cm-live-tag">LIVE</small>' : ""}</div></div>`
    });
  }

  /* ---------- Base map: campus drawn from campus.js (plain OSM tiles if campus.js is missing) ---------- */
  function drawBase(map, root, onDetail) {
    map.attributionControl.remove();
    let overview = 14, lastZoom, lastScale, lastStyle;
    const g = {};
    let renderedZoom;
    if (!HAS_CAMPUS) {
      L.tileLayer(OSM, { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map);
    } else {
      const renderer = L.canvas({ padding: 0.5 });
      const opt = { renderer, interactive: false };
      // Leaflet scales its existing bitmap between redraws during flyTo/pinch.
      renderer.on("update", () => {
        renderedZoom = map.getZoom();
        style();
      });
      for (const key of ["area", "glow", "minor", "major", "bld", "bound"]) {
        g[key] = L.featureGroup().addTo(map);
      }
      CAMPUS.areas.forEach((p) => g.area.addLayer(L.polygon(p, opt)));
      CAMPUS.roads.forEach(({ m, p }) => {
        if (m) { g.glow.addLayer(L.polyline(p, opt)); g.major.addLayer(L.polyline(p, opt)); }
        else g.minor.addLayer(L.polyline(p, opt));
      });
      CAMPUS.buildings.forEach((p) => g.bld.addLayer(L.polygon(p, opt)));
      CAMPUS.boundary.forEach((p) => g.bound.addLayer(L.polygon(p, opt)));
      map.options.maxBoundsViscosity = 1;
      map.setMaxBounds(L.latLngBounds(CAMPUS.bounds).pad(0.2));
    }

    let main;
    function style() {
      const zoom = map.getZoom() ?? overview;
      const scale = map.getZoomScale(zoom, renderedZoom ?? zoom);
      const theme = root.dataset.style;
      if (lastZoom === zoom && lastScale === scale && lastStyle === theme) return;
      if (!main || theme !== lastStyle) {
        const scan = getComputedStyle(root).getPropertyValue("--scan").trim() || "0,210,255";
        main = theme === "holo" ? "#00e5ff" : "rgb(" + scan + ")";
      }
      lastZoom = zoom;
      lastScale = scale;
      lastStyle = theme;
      const t = Math.max(0, Math.min(1, (zoom - overview) / (map.getMaxZoom() - overview)));
      if (onDetail) onDetail(t);
      if (!HAS_CAMPUS) return;
      const width = (low, high) => (low + (high - low) * t) / scale;
      g.area.setStyle({ color: "#195060", weight: width(.5, 1), opacity: .5, fillColor: "#06252c", fillOpacity: .65 });
      g.glow.setStyle({ color: main, weight: width(2.2, 6), opacity: .015 + .075 * t });
      g.minor.setStyle({ color: "#147d96", weight: width(.8, 2), opacity: .68 + .22 * t });
      g.major.setStyle({ color: main, weight: width(1.4, 3.2), opacity: .9 });
      g.bld.setStyle({ color: "#509aad", weight: width(.6, 1.4), opacity: .74 + .16 * t, fillColor: "#10243d", fillOpacity: .84 });
      g.bound.setStyle({ color: main, weight: width(1, 1.8), opacity: .56, dashArray: "7 6", fill: false });
    }
    function apply(fittedZoom = overview) {
      overview = Math.min(fittedZoom, map.getMaxZoom() - .01);
      lastZoom = null;
      style();
    }
    apply();
    map.on("zoom zoomend", style);
    return apply;
  }
  const campusBounds = () => L.latLngBounds(HAS_CAMPUS ? CAMPUS.bounds : PLACES.map((p) => [p.lat, p.lng])).pad(HAS_CAMPUS ? 0 : 0.3);

  // Rotate in Web Mercator pixels. Leaflet still handles every screen gesture
  // in its normal axes. Only display coordinates pass through this transform.
  const identity = (point) => point;
  function portraitView(space) {
    const crs = L.CRS.EPSG3857, pivot = crs.latLngToPoint(campusBounds().getCenter(), 16);
    const relative = (ll) => crs.latLngToPoint(L.latLng(ll), 16).subtract(pivot);
    const points = [...CAMPUS.boundary, ...CAMPUS.areas, ...CAMPUS.buildings,
      ...CAMPUS.roads.map(r => r.p)].flat().concat(PLACES.map(p => [p.lat, p.lng])).map(relative);
    let best = 0, angle, corners;
    for (let degrees = 0; degrees < 180; degrees++) {
      const a = degrees * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      for (const p of points) {
        const x = c * p.x - s * p.y, y = s * p.x + c * p.y;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
      const scale = Math.min(space.x / (right - left), space.y / (bottom - top));
      if (bottom - top > right - left && scale > best) {
        best = scale;
        angle = a;
        corners = [[left, top], [right, bottom]];
      }
    }
    const absolute = (p) => crs.pointToLatLng(pivot.add(p), 16);
    function rotate(ll, sign) {
      const p = relative(ll), c = Math.cos(angle), s = sign * Math.sin(angle);
      return absolute([c * p.x - s * p.y, s * p.x + c * p.y]);
    }
    return { angle, bounds: L.latLngBounds(corners.map(absolute)),
      forward: ll => rotate(ll, 1), inverse: ll => rotate(ll, -1) };
  }

  /* ---------- Home page section ---------- */
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function initHome(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    root.classList.add("cm", "cm-home");
    root.dataset.style = getStyle();
    root.innerHTML = `
      <div class="cm-map"></div><div class="cm-grid"></div><div class="cm-radar"></div>
      <div class="cm-top">
        <div class="cm-field">
          ${svg("search")}
          <input class="cm-search" type="search" role="combobox" placeholder="Search campus..." aria-label="Search campus" autocomplete="off" aria-autocomplete="list" aria-controls="cm-results" aria-expanded="false">
          <button type="button" class="cm-clear" aria-label="Clear search" hidden>${svg("clear")}</button>
          <div class="cm-results" id="cm-results" role="listbox" aria-label="Campus places" hidden></div>
        </div>
        <div class="cm-chips" role="group" aria-label="Filter by category"></div>
      </div>
      <div class="cm-empty" role="status" hidden>No events are live right now.</div>
      <div class="cm-scale" aria-label="Map distance scale"><span></span></div>
      <div class="cm-compass cm-fab" role="img" aria-label="Geographic north"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path fill="#ff548a" d="M16 2l6 16-6-3-6 3Z"/><path fill="#91cbdb" d="M16 30l-6-11 6-3 6 3Z"/></svg><span>N</span></div>
      <button type="button" class="cm-fab cm-reset" aria-label="Reset campus view">${svg("fit")}</button>
      <button type="button" class="cm-fab cm-stylebtn" aria-label="Change map colour style">◐</button>
      <button type="button" class="cm-fab cm-locatebtn" aria-label="Show my location"><span>➤</span>${svg("locate")}</button>
      <div class="cm-card"><button type="button" class="cm-handle" aria-expanded="false" aria-label="Expand location details"></button><button type="button" class="cm-close" aria-label="Close location details">✕</button>
        <small class="cm-cat"></small><h3 class="cm-name"></h3><p class="cm-desc"></p><p class="cm-where"></p><p class="cm-live" hidden></p>
        <div class="cm-actions"><a class="cm-btn dark cm-dir" target="_blank" rel="noopener">Directions</a><button type="button" class="cm-btn cm-share">Share</button></div></div>`;
    const q = (s) => root.querySelector(s);

    const map = L.map(q(".cm-map"), { zoomSnap: 0.25, zoomDelta: 0.5, maxZoom: 19, trackResize: false });
    const apply = drawBase(map, root);

    const markers = {}, zones = L.layerGroup().addTo(map);
    let cat = "all", sel = null;

    PLACES.forEach((p) => {
      markers[p.id] = L.marker([p.lat, p.lng], { icon: pinIcon(p, false, false), title: p.name }).addTo(map).on("click", e => select(nearbyPin(e) || p.id));
    });

    let mode = "overview", flying = false, overview, resizeTimer;
    const container = map.getContainer();
    const desktop = matchMedia("(min-width:900px)");

    function cancelFlight() {
      if (!flying) return;
      flying = false;
      map.setView(map.getCenter(), map.getZoom(), { animate: false });
    }
    map.on("moveend", () => { flying = false; });
    function takeControl() {
      mode = "manual";
      cancelFlight();
    }
    for (const event of ["pointerdown", "mousedown", "touchstart", "wheel", "dblclick"]) {
      container.addEventListener(event, takeControl, { capture: true, passive: true });
    }
    map.on("dragstart", takeControl);
    container.addEventListener("keydown", (e) => {
      if (e.key.startsWith("Arrow") || ["+", "-", "="].includes(e.key)) takeControl();
    });

    function moveTo(center, zoom, animate) {
      cancelFlight();
      if (!animate || reducedMotion.matches) {
        map.setView(center, zoom, { animate: false });
      } else if (map.getZoom() === zoom) {
        map.panTo(center, { animate: true, duration: 0.6 });
        flying = true;
      } else {
        map.flyTo(center, zoom, { duration: 0.6 });
        flying = true;
      }
    }

    function focusPlace(animate) {
      const p = place(sel), card = q(".cm-card");
      const zoom = Math.min(18, map.getMaxZoom());
      const offset = desktop.matches
        ? L.point((card.offsetWidth + 32 - 88) / 2, (panel.offsetTop + panel.offsetHeight) / 2)
        : L.point(0, (panel.offsetTop + panel.offsetHeight - card.offsetHeight) / 2);
      if (!desktop.matches && matchMedia("(orientation:landscape)").matches) {
        offset.x = (card.offsetWidth - 64) / 2;
        offset.y = (panel.offsetTop + panel.offsetHeight) / 2;
      }
      const center = map.unproject(map.project(view.forward([p.lat, p.lng]), zoom).subtract(offset), zoom);
      moveTo(center, zoom, animate);
    }

    const northUp = { angle: 0, forward: identity, inverse: identity };
    let view = northUp, userPosition;
    const vectors = [];
    map.eachLayer(layer => {
      if (layer instanceof L.FeatureGroup) layer.eachLayer(path => vectors.push([path, path.getLatLngs()]));
    });

    function orient(next) {
      if (view.angle === next.angle) return;
      view = next;
      // Always start from the original vertices, including after repeated rotations.
      function projectPath(path) {
        return path.map(pt => Array.isArray(pt) ? projectPath(pt) : view.forward(pt));
      }
      for (const [layer, path] of vectors) layer.setLatLngs(projectPath(path));
      for (const p of PLACES) markers[p.id].setLatLng(view.forward([p.lat, p.lng]));
      if (me) me.setLatLng(view.forward(userPosition));
      paint();
    }

    // The order breaks ties within each zoom tier. Spacing is evaluated in
    // screen pixels so the same rules work for either campus orientation.
    const priority = [
      "auditorium", "main-gate", "community-centre", "uhl", "robotics-arena", "sbs",
      "main-building", "central-library", "hockey-ground", "health-center", "lhc",
      "football-ground", "exhibition-arena", "bb-court", "sac", "canteen",
      "bhr", "shr", "mhr", "atm", "nescafe", "dominos"
    ];
    const ranked = PLACES.map((p, index) => ({ p, index, marker: markers[p.id], rank: priority.indexOf(p.id) }));
    let frame, obstacles, progress = 0, budget = 6;
    function schedulePins() {
      if (!desktop.matches && !frame && isOpen()) frame = requestAnimationFrame(arrangePins);
    }
    function measurePins() {
      obstacles = null;
      for (const item of ranked) item.labelSize = null;
      schedulePins();
    }
    map.on("move zoomend", schedulePins);
    if (document.fonts) document.fonts.ready.then(measurePins);

    function intersects(a, b, gap = 4) {
      return a.left < b.right + gap && a.right > b.left - gap &&
        a.top < b.bottom + gap && a.bottom > b.top - gap;
    }

    function arrangePins() {
      frame = null;
      if (desktop.matches || !overview || !isOpen()) return;
      const size = map.getSize(), card = q(".cm-card");
      if (!obstacles) {
        const origin = root.getBoundingClientRect();
        obstacles = [field, ...chips.children, ...root.querySelectorAll(".cm-fab, .leaflet-control-zoom"),
          root.parentElement.querySelector(".cm-fullscreen-close")].map(el => {
          const rect = el.getBoundingClientRect();
          const left = rect.left - origin.left, top = rect.top - origin.top;
          return { left, top, right: left + rect.width, bottom: top + rect.height };
        });
        obstacles.push({ left: scale.offsetLeft, right: scale.offsetLeft + 100,
          top: scale.offsetTop - 14, bottom: scale.offsetTop + 6 });
        obstacles.push({ left: 0, right: size.x, top: size.y - 20, bottom: size.y });
        if (card.classList.contains("open")) obstacles.push({
          left: card.offsetLeft, right: card.offsetLeft + card.offsetWidth,
          top: card.offsetTop, bottom: size.y
        });
      }
      const query = search.value.trim().toLowerCase();
      const filtering = cat !== "all" || query;
      const zoom = map.getZoom(), max = zoom >= map.getMaxZoom();
      // Keep the overview sparse, then unlock the full set between 25% and 75%.
      const reveal = Math.max(0, Math.min(1, (progress - 0.25) / 0.5));
      const target = 6 + (ranked.length - 6) * reveal;
      // A small dead band prevents repeated toggling during a pinch.
      if (Math.abs(target - budget) > 0.6) budget = Math.round(target);
      const pins = [], labels = [];
      const base = 18 + 16 * progress;
      for (const item of ranked) {
        const { p, marker } = item;
        item.selected = p.id === sel;
        item.match = !filtering || matches(p);
        item.forced = (item.selected && cat !== "live") || item.live || (item.match && query === p.name.toLowerCase());
        item.score = (item.selected ? 1000 : 0) + (item.live ? 100 : 0) +
          (item.match ? 50 : 0) - item.rank;
        item.show = item.name = item.split = false;
        const el = marker.getElement();
        if (!item.labelSize) {
          const label = el.querySelector(".cm-place-name");
          item.labelSize = { w: label.offsetWidth, h: label.offsetHeight };
        }
      }
      ranked.sort((a, b) => b.score - a.score);
      for (const item of ranked) {
        const { marker, selected, live, forced } = item;
        if (!forced && (!item.match || (!filtering && pins.length >= budget))) continue;
        const { x, y } = map.latLngToContainerPoint(marker.getLatLng());
        const radius = (selected ? Math.min(40, base * 1.18) : base) / 2;
        const top = y - (live ? 59 : 41) * radius / 17;
        const rect = { left: x - radius, right: x + radius, top, bottom: y };
        const gap = filtering ? 3 : 4 + 10 * Math.max(0, 1 - progress * 3);
        if (!forced && !max && (pins.some(other => intersects(rect, other, gap)) ||
          labels.some(other => intersects(rect, other)))) continue;
        // Closely spaced live venues keep their exact anchors. Separate the bolts.
        if (live) {
          const other = pins.find(r => r.live && intersects(rect, r, 0));
          if (other) {
            other.live.split = "left";
            item.split = "right";
          }
          rect.live = item;
        }
        item.show = true;
        pins.push(rect);
        const { w, h } = item.labelSize;
        item.box = { left: x - w / 2, right: x + w / 2, top: top - h - 5, bottom: top - 5 };
        if (selected) labels.push(item.box);
      }
      // Reserve icons first. Labels can yield without removing their markers.
      for (const item of ranked) {
        if (!item.show) continue;
        const box = item.box;
        if (item.selected) { item.name = true; continue; }
        // Fractional Leaflet zooms can evaluate just below the exact midpoint.
        if (progress + 1e-9 < 0.5) continue;
        if (box.left < 3 || box.right > size.x - 3 || box.top < 0 || box.bottom > size.y ||
          obstacles.some(r => intersects(box, r)) || pins.some(r => intersects(box, r, 3)) ||
          labels.some(r => intersects(box, r, 6))) continue;
        labels.push(box);
        item.name = true;
      }
      for (const item of ranked) {
        const el = item.marker.getElement();
        let badge = false;
        if (item.live && item.name && progress + 1e-9 >= .5) {
          const box = item.box, x = (box.left + box.right) / 2;
          const tag = { left: x - 16, right: x + 16, top: box.top - 15, bottom: box.top - 2 };
          badge = tag.top > 0 && ![...pins, ...obstacles, ...labels].some(r => r !== box && intersects(tag, r));
          if (badge) {
            labels.push(tag);
            el.style.setProperty("--cm-name-height", item.labelSize.h + "px");
          }
        }
        el.classList.toggle("cm-badged", badge);
        el.classList.toggle("cm-suppressed", !item.show);
        el.classList.toggle("cm-named", item.name);
        el.classList.toggle("cm-bolt-left", item.split === "left");
        el.classList.toggle("cm-bolt-right", item.split === "right");
        if (el.tabIndex !== (item.show ? 0 : -1)) el.tabIndex = item.show ? 0 : -1;
      }
    }

    function sizePins() {
      if (desktop.matches || !overview) return;
      const t = Math.max(0, Math.min(1, (map.getZoom() - overview.zoom) / (map.getMaxZoom() - overview.zoom)));
      progress = t;
      const size = 18 + 16 * t;
      root.style.setProperty("--cm-pin-scale", size / 34);
      root.style.setProperty("--cm-selected-scale", Math.min(40, size * 1.18) / 34);
      root.style.setProperty("--cm-pin-glow", (5 + t * 7) + "px");
    }
    map.on("zoom", sizePins);

    const panel = q(".cm-top");
    const sheet = q(".cm-card"), handle = q(".cm-handle");
    const compass = q(".cm-compass"), scale = q(".cm-scale");
    let scaleFrame;
    function updateScale() {
      scaleFrame = null;
      if (desktop.matches || !isOpen()) return;
      // Measure across the scale itself, reversing the portrait display transform.
      const y = scale.offsetTop + scale.offsetHeight;
      const at = x => view.inverse(map.containerPointToLatLng([x, y]));
      const meters = map.distance(at(scale.offsetLeft), at(scale.offsetLeft + 100));
      const unit = 10 ** Math.floor(Math.log10(meters));
      const value = [5, 2, 1].find(n => n * unit <= meters) * unit;
      scale.style.width = (100 * value / meters) + "px";
      const text = value >= 1000 ? (value / 1000) + " km" : value + " m";
      if (scale.firstElementChild.textContent !== text) scale.firstElementChild.textContent = text;
    }
    function refreshControls() {
      const height = !desktop.matches && sel ? sheet.offsetHeight : 0;
      root.style.setProperty("--cm-sheet", height + "px");
      obstacles = null;
      schedulePins();
      requestScale();
    }
    function requestScale() {
      if (!desktop.matches && !scaleFrame) scaleFrame = requestAnimationFrame(updateScale);
    }
    map.on("move", requestScale);
    function expandSheet(expanded) {
      sheet.classList.toggle("cm-expanded", expanded);
      handle.setAttribute("aria-expanded", String(expanded));
      handle.setAttribute("aria-label", expanded ? "Collapse location details" : "Expand location details");
      refreshControls();
    }
    let gesture, dragged;
    handle.onclick = e => { if (!dragged || !e.detail) expandSheet(!sheet.classList.contains("cm-expanded")); };
    function beginDrag(e) {
      if (desktop.matches || !e.isPrimary || e.button !== 0) return;
      dragged = false;
      gesture = { id: e.pointerId, start: e.clientY };
      handle.setPointerCapture(e.pointerId);
      sheet.classList.add("cm-dragging");
    }
    handle.onpointerdown = beginDrag;
    handle.onpointermove = e => {
      if (gesture?.id !== e.pointerId) return;
      const dy = e.clientY - gesture.start;
      sheet.style.transform = "translateY(" + Math.max(-18, dy) + "px)";
    };
    function endDrag(e) {
      if (gesture?.id !== e.pointerId) return;
      const dy = e.clientY - gesture.start;
      gesture = null;
      sheet.classList.remove("cm-dragging");
      sheet.style.transform = "";
      if (e.type === "pointercancel" || Math.abs(dy) < 8) return;
      dragged = true;
      if (dy > 50) resetView();
      else if (dy < -16) expandSheet(true);
    }
    handle.onpointerup = handle.onpointercancel = endDrag;


    function layout(opening, intro = false) {
      clearTimeout(resizeTimer);
      cancelFlight();
      if (opening) mode = "overview";
      const current = mode === "manual" ? view.inverse(map.getCenter()) : null;
      map.invalidateSize({ pan: false, animate: false });
      // Compute Leaflet's padded fit without moving a selected or manually panned view.
      const size = map.getSize(), portrait = HAS_CAMPUS && !desktop.matches && size.y > size.x;
      const side = desktop.matches ? 32 : 14;
      root.style.setProperty("--cm-header-bottom", (panel.offsetTop + panel.offsetHeight) + "px");
      const start = L.point(side, panel.offsetTop + panel.offsetHeight + 14);
      const bottom = desktop.matches ? 40 : portrait ? 140 : 96;
      const end = L.point(side, bottom);
      const next = portrait ? portraitView(size.subtract(start).subtract(end)) : northUp;
      const bounds = next.bounds || campusBounds();
      map.options.zoomSnap = portrait ? 0.01 : 0.25;
      orient(next);
      compass.querySelector("svg").style.transform = "rotate(" + view.angle + "rad)";
      compass.setAttribute("aria-label", "North, " + Math.round(view.angle * 180 / Math.PI) + " degrees clockwise from screen top");
      map.setMaxBounds(null);
      map.setMinZoom(0);
      const zoom = map.getBoundsZoom(bounds, false, start.add(end));
      const midpoint = map.project(bounds.getSouthWest(), zoom).add(map.project(bounds.getNorthEast(), zoom)).divideBy(2);
      const center = map.unproject(midpoint.add(end.subtract(start).divideBy(2)), zoom);
      overview = { center, zoom };
      apply(zoom);
      const half = size.divideBy(2), origin = map.project(center, zoom - 1);
      const limits = bounds.pad(0.2)
        .extend(map.unproject(origin.subtract(half), zoom - 1))
        .extend(map.unproject(origin.add(half), zoom - 1));
      if (mode === "selected") focusPlace(false);
      else if (current) moveTo(view.forward(current), Math.max(zoom - 1, map.getZoom()), false);
      else if (intro) {
        map.setView(center, zoom - 0.75, { animate: false });
        map.flyTo(center, zoom, { duration: 0.9, easeLinearity: 0.25 });
        flying = true;
      } else moveTo(center, zoom, false);
      map.setMinZoom(zoom - 1);
      map.setMaxBounds(limits);
      sizePins();
      filter();
      revealChip(chips.querySelector(".on"));
      measurePins();
      refreshControls();
    }

    // The portal dispatches synthetic resize events on body class changes.
    function resized() {
      const size = map.getSize();
      return container.clientWidth !== size.x || container.clientHeight !== size.y;
    }
    function scheduleLayout() {
      if (!isOpen() || !resized()) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (isOpen() && resized()) layout(false);
      }, 160);
    }
    window.addEventListener("resize", scheduleLayout);
    window.addEventListener("orientationchange", scheduleLayout);

    function showLive(id) {
      const n = liveAt(id), el = q(".cm-live");
      el.hidden = !n.length;
      el.textContent = "⚡ Live now: " + n.join(", ");
    }
    function paint() {
      zones.clearLayers();
      ranked.forEach(item => {
        const { p, marker } = item;
        const live = liveAt(p.id).length > 0;
        if (item.live !== live || item.picked !== (p.id === sel)) {
          item.live = live;
          item.picked = p.id === sel;
          marker.setIcon(pinIcon(p, item.picked, live, item.index));
        }
        if (live) L.circle(view.forward([p.lat, p.lng]), { radius: 45, className: "live-zone", interactive: false }).addTo(zones);
      });
      if (sel) showLive(sel);
      if (cat === "live") filter();
      obstacles = null;
      schedulePins();
    }

    const chips = q(".cm-chips"), search = q(".cm-search");
    const chipIcons = { live: "bolt", essential: "medical", venue: "stage" };
    [["all", "All"], ["live", "Live"]].concat(Object.keys(CATEGORIES).map((k) => [k, CATEGORIES[k].label])).forEach(([k, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "cm-chip" + (k === "all" ? " on" : "");
      b.innerHTML = svg(chipIcons[k] || k) + esc(k === "venue" ? "Event Venues" : label);
      if (k === "live") b.dataset.live = "";
      b.setAttribute("aria-pressed", String(k === cat));
      b.onclick = () => {
        if (k === "live" && sel && !liveAt(sel).length) closeCard();
        dismissResults();
        revealChip(b);
        cat = k;
        chips.querySelectorAll(".cm-chip").forEach(x => {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        filter();
      };
      chips.appendChild(b);
    });
    const matches = (p) => {
      const t = search.value.trim().toLowerCase();
      return (cat === "all" || p.category === cat || (cat === "live" && liveAt(p.id).length > 0)) && (!t || (p.name + " " + p.desc + " " + CATEGORIES[p.category].label).toLowerCase().includes(t));
    };
    function filter() {
      q(".cm-empty").hidden = cat !== "live" || ranked.some(item => item.live);
      PLACES.forEach((p) => {
        const m = markers[p.id], on = !desktop.matches || matches(p);
        if (on && !map.hasLayer(m)) m.addTo(map);
        if (!on && map.hasLayer(m)) map.removeLayer(m);
        if (desktop.matches && m.getElement()) {
          m.getElement().classList.remove("cm-suppressed", "cm-named", "cm-bolt-left", "cm-bolt-right");
          m.getElement().tabIndex = 0;
        }
      });
      schedulePins();
    }
    const field = q(".cm-field"), results = q(".cm-results"), clear = q(".cm-clear");
    let active = -1;
    function dismissResults() {
      results.hidden = true;
      search.setAttribute("aria-expanded", "false");
      search.removeAttribute("aria-activedescendant");
      active = -1;
    }
    function suggest() {
      dismissResults();
      const term = search.value.trim().toLowerCase();
      clear.hidden = !search.value;
      if (!term) return;
      results.replaceChildren();
      for (const p of PLACES.filter(matches)) {
        const option = document.createElement("div");
        option.id = "cm-option-" + p.id;
        option.setAttribute("role", "option");
        option.dataset.place = p.id;
        const i = p.name.toLowerCase().indexOf(term);
        const name = i < 0 ? esc(p.name) : esc(p.name.slice(0, i)) +
          "<mark>" + esc(p.name.slice(i, i + term.length)) + "</mark>" + esc(p.name.slice(i + term.length));
        option.innerHTML = svg(symbols[p.id] || p.category) + "<span>" + name + "</span>";
        results.appendChild(option);
      }
      if (!results.childElementCount) results.innerHTML = '<div role="option" aria-disabled="true">No matching places</div>';
      results.hidden = false;
      results.scrollTop = 0;
      search.setAttribute("aria-expanded", "true");
    }
    function choose(option) {
      if (!option?.dataset.place) return;
      const p = place(option.dataset.place);
      search.value = p.name;
      dismissResults();
      search.blur();
      filter();
      select(p.id);
    }
    search.addEventListener("input", () => { filter(); suggest(); });
    search.addEventListener("focus", suggest);
    search.addEventListener("click", () => { if (results.hidden) suggest(); });
    clear.onclick = () => {
      search.value = "";
      filter();
      suggest();
      search.focus({ preventScroll: true });
    };
    // Keep focus in the combobox until the option's click has been dispatched.
    results.onmousedown = e => e.preventDefault();
    results.onclick = e => choose(e.target.closest("[data-place]"));
    root.parentElement.addEventListener("pointerdown", e => {
      if (!field.contains(e.target)) dismissResults();
    }, true);
    search.addEventListener("keydown", e => {
      if (e.isComposing) return;
      if (e.key === "Escape" && !results.hidden) {
        e.preventDefault();
        e.stopPropagation();
        dismissResults();
      } else if (e.key === "Tab") dismissResults();
      else if (e.key === "Enter") {
        e.preventDefault();
        if (search.value.trim()) {
          if (results.hidden) suggest();
          choose(results.children[Math.max(0, active)]);
        }
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (results.hidden) suggest();
        if (results.hidden || !results.firstElementChild.dataset.place) return;
        const options = results.children;
        if (active >= 0) options[active].setAttribute("aria-selected", "false");
        if (active < 0) active = e.key === "ArrowDown" ? 0 : options.length - 1;
        else active = (active + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
        options[active].setAttribute("aria-selected", "true");
        search.setAttribute("aria-activedescendant", options[active].id);
        options[active].scrollIntoView({ block: "nearest" });
      }
    });

    function revealChip(button) {
      const left = button.offsetLeft - chips.scrollLeft;
      const overflow = left + button.offsetWidth - chips.clientWidth;
      const delta = left < 0 ? left : Math.max(0, overflow);
      if (delta) chips.scrollBy({ left: delta, behavior: reducedMotion.matches ? "instant" : "smooth" });
    }
    chips.addEventListener("wheel", e => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      chips.scrollLeft += delta * (e.deltaMode === 1 ? 16 : 1);
    }, { passive: false });
    chips.addEventListener("keydown", e => {
      const buttons = Array.from(chips.children);
      const index = buttons.indexOf(e.target);
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: buttons.length - 1 }[e.key];
      if (next == null) return;
      e.preventDefault();
      const button = buttons[(next + buttons.length) % buttons.length];
      button.focus({ preventScroll: true });
      revealChip(button);
    });
    chips.addEventListener("scroll", () => { obstacles = null; schedulePins(); });

    function select(id) {
      const p = place(id);
      if (!p) return;
      sel = id; paint();
      mode = "selected";
      q(".cm-cat").textContent = CATEGORIES[p.category].label.toUpperCase();
      q(".cm-name").textContent = p.name;
      q(".cm-desc").textContent = "ℹ️ " + p.desc;
      q(".cm-where").textContent = "📍 " + p.where;
      q(".cm-dir").href = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=walking`;
      showLive(id);
      root.classList.add("cm-has-place");
      sheet.classList.add("open");
      expandSheet(false);
      focusPlace(true);
    }
    function closeCard() {
      sel = null;
      paint();
      root.classList.remove("cm-has-place");
      sheet.classList.remove("open");
      expandSheet(false);
    }
    function resetView() {
      closeCard();
      mode = "overview";
      moveTo(overview.center, overview.zoom, true);
    }
    q(".cm-close").onclick = q(".cm-reset").onclick = resetView;
    // Give each pin a 44px target, resolving overlaps by nearest visible center.
    function nearbyPin({ originalEvent: event }) {
      if (desktop.matches || !event || event.detail === 0) return;
      let nearest, distance = 22;
      for (const [id, marker] of Object.entries(markers)) {
        if (!map.hasLayer(marker) || marker.getElement().classList.contains("cm-suppressed")) continue;
        const rect = marker.getElement().querySelector(".cm-symbol").getBoundingClientRect();
        const d = Math.hypot(event.clientX - rect.left - rect.width / 2,
          event.clientY - rect.top - rect.height / 2);
        if (d < distance) { distance = d; nearest = id; }
      }
      return nearest;
    }
    map.on("click", (e) => {
      const id = nearbyPin(e);
      if (id) select(id);
      else closeCard();
    });

    q(".cm-share").onclick = async () => {
      const btn = q(".cm-share"), url = `${location.origin}${location.pathname}?place=${sel}#campus`;
      try {
        if (navigator.share) await navigator.share({ title: q(".cm-name").textContent, url });
        else { await navigator.clipboard.writeText(url); btn.textContent = "Link copied"; }
      } catch (e) {}
      setTimeout(() => (btn.textContent = "Share"), 1800);
    };

    let me = null;
    q(".cm-locatebtn").onclick = () => { takeControl(); map.locate({ setView: view === northUp, maxZoom: 18 }); };
    map.on("locationfound", (e) => {
      if (me) map.removeLayer(me);
      userPosition = e.latlng;
      const point = view.forward(userPosition);
      if (view !== northUp) map.setView(point, Math.min(18, map.getBoundsZoom(e.bounds)));
      me = L.circleMarker(point, { radius: 8, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 }).addTo(map);
    });
    map.on("locationerror", () => alert("Couldn't get your location. Check that location access is allowed."));

    q(".cm-stylebtn").onclick = () => {
      const n = STYLES[(STYLES.indexOf(root.dataset.style) + 1) % STYLES.length];
      root.dataset.style = n;
      try { localStorage.setItem("cm-style", n); } catch (e) {}
      apply();
    };

    paint();
    setInterval(() => { paint(); refreshControls(); }, 60000);                       // re-check live events every minute
    return { select, layout, stop() {
      dismissResults();
      clearTimeout(resizeTimer);
      cancelFlight();
      map.stop();
    } };
  }

  /* ---------- Event popup ---------- */
  let modal, mmap, base, layers, cur, seq = 0;
  const mq = (s) => modal.querySelector(s);

  function ensureModal() {
    if (modal) return;
    modal = document.createElement("div");
    modal.className = "cm cm-modal";
    modal.innerHTML = `
      <div class="cm-dialog" role="dialog" aria-modal="true" aria-labelledby="cm-pop-title">
        <button type="button" class="cm-close" aria-label="Close">✕</button>
        <small class="cm-cat"></small><h3 class="cm-name" id="cm-pop-title"></h3>
        <p class="cm-live" hidden>⚡ Live now</p><p class="cm-meta"></p>
        <div class="cm-nomap" hidden>This event has no fixed spot on the campus map (online or campus-wide).</div>
        <div class="cm-route-ui">
          <div class="cm-fields">
            <label>From<select class="cm-from"></select></label>
            <label>To<input class="cm-to" readonly></label>
          </div>
          <div class="cm-map cm-mini"></div>
          <div class="cm-stats"><span class="cm-dist"></span><span class="cm-time">${svg("walk")}<span></span></span><span class="cm-note"></span></div>
          <div class="cm-actions"><a class="cm-btn dark cm-dir" target="_blank" rel="noopener">Open in Google Maps</a><button type="button" class="cm-btn cm-closebtn">Close</button></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    mq(".cm-close").onclick = closeModal;
    mq(".cm-closebtn").onclick = closeModal;
    mq(".cm-from").onchange = route;
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
  }
  function closeModal() { modal.classList.remove("open"); document.documentElement.style.overflow = ""; }

  const locate = () => new Promise((res, rej) =>
    navigator.geolocation
      ? navigator.geolocation.getCurrentPosition((p) => res({ lat: p.coords.latitude, lng: p.coords.longitude }), rej, { enableHighAccuracy: true, timeout: 8000 })
      : rej());

  function fillFrom(destId) {
    const rank = (p) => (p.id === "main-gate" ? 0 : p.category === "hostels" ? 1 : 2);
    const others = PLACES.filter((p) => p.id !== destId).sort((a, b) => rank(a) - rank(b));
    mq(".cm-from").innerHTML = '<option value="me">📍 My location</option>' + others.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
    mq(".cm-from").value = others.some((p) => p.id === "main-gate") ? "main-gate" : others[0].id;
  }

  let pathLine, pathOutline, endpoints = [], routeDetail = 0;
  function styleRoute(t) {
    routeDetail = t;
    if (!pathLine) return;
    const weight = 2.8 + 1.6 * t;
    pathOutline.setStyle({ weight: weight + 2.4 });
    pathLine.setStyle({ weight });
  }

  function labelRoute() {
    if (!pathLine) return;
    const size = mmap.getSize();
    const line = pathLine.getLatLngs().map(p => mmap.latLngToContainerPoint(p));
    const boxes = endpoints.map(({ marker, rise, radius }) => {
      const p = mmap.latLngToContainerPoint(marker.getLatLng());
      return L.bounds([p.x - radius, p.y - rise], [p.x + radius, p.y + 8]);
    });
    for (const { marker, rise, radius, label } of endpoints) {
      const { x, y } = mmap.latLngToContainerPoint(marker.getLatLng());
      const w = label.offsetWidth, h = label.offsetHeight;
      label.style.visibility = "hidden";
      if (x < 0 || y < 0 || x > size.x || y > size.y) continue;
      const above = -rise - h - 6, beside = -(rise + h) / 2;
      for (const [dx, dy] of [[-w / 2, above], [radius + 7, beside], [-w - radius - 7, beside], [-w / 2, 15]]) {
        const box = L.bounds([x + dx - 3, y + dy - 3], [x + dx + w + 3, y + dy + h + 3]);
        if (box.min.x < 4 || box.min.y < 4 || box.max.x > size.x - 4 || box.max.y > size.y - 19) continue;
        if (box.min.x < 46 && box.min.y < 80) continue;
        if (boxes.some(b => b.intersects(box))) continue;
        if (line.some((p, i) => i && L.LineUtil.clipSegment(line[i - 1], p, box))) continue;
        label.style.left = (radius + dx) + "px";
        label.style.top = (marker.options.icon.options.iconAnchor[1] + dy) + "px";
        label.style.visibility = "visible";
        boxes.push(box);
        break;
      }
    }
  }

  function endpoint(point, icon, text, rise) {
    const marker = L.marker(point, { icon, title: text }).addTo(layers);
    const label = L.DomUtil.create("span", "cm-end-label", marker.getElement());
    label.textContent = text;
    endpoints.push({ marker, label, rise, radius: icon.options.iconAnchor[0] });
  }

  async function route() {
    const { ev, dest } = cur, n = ++seq, from = mq(".cm-from").value;
    const setStats = (d, t, note) => { mq(".cm-dist").textContent = d; mq(".cm-time span").textContent = t; mq(".cm-time").hidden = !t; mq(".cm-note").textContent = note || ""; };
    layers.clearLayers();
    endpoints = [];
    pathLine = pathOutline = null;
    setStats("", "", "");
    const dir = mq(".cm-dir");
    let a;
    if (from === "me") {
      try { a = await locate(); } catch (e) { setStats("", "", "Couldn't get your location. Pick a starting point instead."); return; }
      if (n !== seq) return;
      dir.href = `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${dest.lat},${dest.lng}&travelmode=walking`;
      if (haversine(a, dest) > 3000) { setStats("", "", "You seem to be away from campus. Pick a starting point instead."); return; }
    } else {
      a = place(from);
      dir.href = `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${dest.lat},${dest.lng}&travelmode=walking`;
    }
    const live = isLive(ev.id);
    endpoint([dest.lat, dest.lng], pinIcon(dest, false, live), dest.name, live ? 59 : 41);
    endpoint([a.lat, a.lng], L.divIcon({
      className: "cm-origin", iconSize: [18, 18], iconAnchor: [9, 9]
    }), a.name || "My location", 10);

    let pts = null, meters = 0, estimated = false;
    try {
      const r = await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a.lng},${a.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`);
      const j = await r.json();
      if (j.routes && j.routes[0]) { pts = j.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]); meters = j.routes[0].distance; }
    } catch (e) {}
    if (n !== seq) return;
    if (!pts) { pts = [[a.lat, a.lng], [dest.lat, dest.lng]]; meters = haversine(a, dest); estimated = true; }
    const stroke = { lineCap: "round", lineJoin: "round", interactive: false, dashArray: estimated ? "6 8" : null };
    pathOutline = L.polyline(pts, { ...stroke, color: "#090c1b", opacity: .9 }).addTo(layers);
    pathLine = L.polyline(pts, { ...stroke, color: "#ffb21a" }).addTo(layers);
    styleRoute(routeDetail);
    const bounds = L.latLngBounds(pts).extend([a.lat, a.lng]).extend([dest.lat, dest.lng]);
    mmap.fitBounds(bounds, { paddingTopLeft: [50, live ? 84 : 68], paddingBottomRight: [38, 42], animate: false });
    labelRoute();
    setStats(meters >= 1000 ? (meters / 1000).toFixed(1) + " km" : Math.round(meters) + " m",
      Math.max(1, Math.round(meters / 80)) + " min walk",
      estimated ? "Straight-line estimate (route service unavailable)." : "");
  }

  function openEvent(ev) {
    ensureModal();
    const loc = LOC[ev.id], dest = loc && loc.venue ? place(loc.venue) : null;
    cur = { ev, dest };
    modal.dataset.style = getStyle();
    mq(".cm-cat").textContent = ev.verseName || String(ev.verse || "event").toUpperCase();
    mq(".cm-name").textContent = ev.name;
    mq(".cm-live").hidden = !isLive(ev.id);
    mq(".cm-meta").textContent = [ev.date, ev.venue].filter(Boolean).join(" · ");
    mq(".cm-nomap").hidden = !!dest;
    mq(".cm-nomap").textContent = (ev.venue ? "Venue: " + ev.venue + ". " : "") + "This event has no fixed spot on the campus map (online or campus-wide).";
    mq(".cm-route-ui").hidden = !dest;
    modal.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    if (!dest) return;
    mq(".cm-to").value = dest.name;
    fillFrom(dest.id);
    if (!mmap) {
      mmap = L.map(mq(".cm-mini"), { minZoom: 14, maxZoom: 19 });
      base = drawBase(mmap, modal, styleRoute);
      mmap.on("moveend", labelRoute);
      layers = L.layerGroup().addTo(mmap);
    }
    mmap.invalidateSize();
    base(mmap.getBoundsZoom(campusBounds()));
    mmap.setView([dest.lat, dest.lng], 17, { animate: false });
    route();
  }

  window.CampusMapPopup = {
    open: openEvent,
    isLive,
    hasVenue: (id) => !!(LOC[id] && LOC[id].venue && place(LOC[id].venue))
  };

  /* ---------- Full-screen campus map ---------- */
  let overlay, home, opener, previousOverflow, scrollY, introTimer;
  const isOpen = () => overlay && overlay.classList.contains("open");

  function open(trigger = document.activeElement) {
    if (isOpen()) return;
    const first = !overlay;
    if (first) {
      overlay = document.createElement("dialog");
      overlay.className = "cm-fullscreen";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Campus map");
      overlay.innerHTML = '<div></div><button type="button" class="cm-fullscreen-close" aria-label="Close campus map">&#10005;</button>';
      overlay.lastElementChild.onclick = close;
      overlay.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
      document.body.appendChild(overlay);
    }
    opener = trigger;
    scrollY = window.scrollY;
    if (!history.state?.cmOpen) history.pushState({ cmOpen: true }, "", location.href);
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    overlay.classList.add("open", "cm-preparing");
    if (overlay.showModal) overlay.showModal();
    if (first) home = initHome(overlay.firstElementChild);
    const intro = first && !reducedMotion.matches;
    home.layout(true, intro);
    if (intro) {
      overlay.classList.add("cm-intro");
      introTimer = setTimeout(() => overlay.classList.remove("cm-intro"), 1600);
    }
    overlay.classList.toggle("cm-reopen", !first);
    overlay.classList.remove("cm-preparing");
    overlay.lastElementChild.focus({ preventScroll: true });
  }

  function hide() {
    clearTimeout(introTimer);
    home.stop();
    overlay.classList.remove("open", "cm-intro");
    if (overlay.open) overlay.close();
    document.documentElement.style.overflow = previousOverflow;
    opener.focus({ preventScroll: true });
    window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
  }

  function close() {
    if (!isOpen()) return;
    if (history.state?.cmOpen) history.back();
    else hide();
  }

  // A map-only traversal must not re-render the underlying events view.
  window.addEventListener("popstate", (e) => {
    if (isOpen() && !e.state?.cmOpen) {
      e.stopImmediatePropagation();
      hide();
    } else if (e.state?.cmOpen) {
      e.stopImmediatePropagation();
      open();
    }
  }, true);

  window.CampusMap = { open, close };
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-open-campus-map]");
    if (!link) return;
    e.preventDefault();
    open(link);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      close();
    }
  });

  const pid = new URLSearchParams(location.search).get("place");
  if (pid) {
    const showPlace = () => { open(); home.select(pid); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showPlace);
    else showPlace();
  }
})();
