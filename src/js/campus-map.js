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

  function pinIcon(p, selected, live, index) {
    const pin = `<div class="pin cat-${p.category}${selected ? " sel" : ""}${live ? " live" : ""}"><span>${CATEGORIES[p.category].icon}</span></div>${live ? '<b class="bolt">⚡</b>' : ""}`;
    return L.divIcon({
      className: "", iconSize: [34, 34], iconAnchor: [17, 34],
      html: index == null ? `<div class="pinwrap">${pin}</div>`
        : `<div class="pinwrap" style="--i:${index}"><div class="cm-detail${selected ? " cm-picked" : ""}${live ? " cm-ongoing" : ""}"><div class="cm-symbol${selected ? " cm-selected" : ""}">${pin}</div><span class="cm-place-name" aria-hidden="true">${esc(p.name)}</span></div></div>`
    });
  }

  /* ---------- Base map: campus drawn from campus.js (plain OSM tiles if campus.js is missing) ---------- */
  const STY = {
    area:  (c) => ({ color: c, weight: 1, opacity: 0.4, fillColor: c, fillOpacity: 0.1 }),
    glow:  (c) => ({ color: c, weight: 9, opacity: 0.12, lineCap: "round" }),
    minor: (c) => ({ color: c, weight: 1, opacity: 0.4 }),
    major: (c) => ({ color: c, weight: 3, opacity: 0.95, lineCap: "round" }),
    bld:   (c) => ({ color: c, weight: 1, opacity: 0.85, fillColor: c, fillOpacity: 0.22 }),
    bound: (c) => ({ color: c, weight: 2, opacity: 0.8, dashArray: "8 6", fill: false })
  };

  function drawBase(map, root) {
    let apply = () => {};
    if (!HAS_CAMPUS) {
      L.tileLayer(OSM, { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map);
    } else {
      const opt = { renderer: L.canvas({ padding: 0.5 }), interactive: false };
      const g = {};
      Object.keys(STY).forEach((k) => (g[k] = L.featureGroup().addTo(map)));
      CAMPUS.areas.forEach((p) => g.area.addLayer(L.polygon(p, opt)));
      CAMPUS.roads.forEach(({ m, p }) => {
        if (m) { g.glow.addLayer(L.polyline(p, opt)); g.major.addLayer(L.polyline(p, opt)); }
        else g.minor.addLayer(L.polyline(p, opt));
      });
      CAMPUS.buildings.forEach((p) => g.bld.addLayer(L.polygon(p, opt)));
      CAMPUS.boundary.forEach((p) => g.bound.addLayer(L.polygon(p, opt)));
      map.attributionControl.addAttribution("Campus data © OpenStreetMap contributors");
      map.options.maxBoundsViscosity = 1;
      map.setMaxBounds(L.latLngBounds(CAMPUS.bounds).pad(0.2));
      apply = () => {
        const scan = getComputedStyle(root).getPropertyValue("--scan").trim() || "0,210,255";
        Object.keys(STY).forEach((k) => g[k].setStyle(STY[k]("rgb(" + scan + ")")));
      };
    }
    apply();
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
      <div class="cm-top"><h2>Campus Map</h2><p>IIT Bhubaneswar · Argul</p>
        <input class="cm-search" type="search" placeholder="Search hostels, schools, food..." aria-label="Search places">
        <div class="cm-chips"></div></div>
      <button type="button" class="cm-fab cm-stylebtn" aria-label="Change map colour style">◐</button>
      <button type="button" class="cm-fab cm-locatebtn" aria-label="Show my location">➤</button>
      <div class="cm-card"><button type="button" class="cm-close" aria-label="Close">✕</button>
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
        ? L.point((Math.max(panel.offsetWidth, card.offsetWidth) + 32 - 88) / 2, 0)
        : L.point(0, (panel.offsetHeight - card.offsetHeight) / 2);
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
        obstacles = [panel, ...root.querySelectorAll(".cm-fab")].map(el => {
          const x = el.offsetLeft, y = el.offsetTop;
          return { left: x, right: x + el.offsetWidth, top: y, bottom: y + el.offsetHeight };
        });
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
        item.forced = item.selected || item.live || (item.match && query === p.name.toLowerCase());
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
    function layout(opening, intro = false) {
      clearTimeout(resizeTimer);
      cancelFlight();
      if (opening) mode = "overview";
      const current = mode === "manual" ? view.inverse(map.getCenter()) : null;
      map.invalidateSize({ pan: false, animate: false });
      // Compute Leaflet's padded fit without moving a selected or manually panned view.
      const size = map.getSize(), portrait = HAS_CAMPUS && !desktop.matches && size.y > size.x;
      const start = desktop.matches ? L.point(panel.offsetWidth + 32, 24) : L.point(12, panel.offsetHeight + 12);
      const end = desktop.matches ? L.point(88, 24) : L.point(12, 96);
      if (portrait) {
        start.x = end.x = 14;
        start.y += 4;
        // The dialog's safe-area padding is already excluded from the map size.
        const controls = q(".cm-stylebtn");
        end.y = Math.max(size.y - controls.offsetTop + 8, q(".leaflet-control-attribution").offsetHeight + 12);
      }
      const next = portrait ? portraitView(size.subtract(start).subtract(end)) : northUp;
      const bounds = next.bounds || campusBounds();
      map.options.zoomSnap = portrait ? 0.01 : 0.25;
      orient(next);
      map.setMaxBounds(null);
      map.setMinZoom(0);
      const zoom = map.getBoundsZoom(bounds, false, start.add(end));
      const midpoint = map.project(bounds.getSouthWest(), zoom).add(map.project(bounds.getNorthEast(), zoom)).divideBy(2);
      const center = map.unproject(midpoint.add(end.subtract(start).divideBy(2)), zoom);
      overview = { center, zoom };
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
      measurePins();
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
      obstacles = null;
      schedulePins();
    }

    const chips = q(".cm-chips"), search = q(".cm-search");
    [["all", "All"]].concat(Object.keys(CATEGORIES).map((k) => [k, CATEGORIES[k].label])).forEach(([k, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "cm-chip" + (k === "all" ? " on" : ""); b.textContent = label;
      b.onclick = () => { cat = k; chips.querySelectorAll(".cm-chip").forEach((x) => x.classList.toggle("on", x === b)); filter(); };
      chips.appendChild(b);
    });
    const matches = (p) => {
      const t = search.value.trim().toLowerCase();
      return (cat === "all" || p.category === cat) && (!t || (p.name + " " + p.desc + " " + CATEGORIES[p.category].label).toLowerCase().includes(t));
    };
    function filter() {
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
    search.addEventListener("input", filter);
    search.addEventListener("keydown", (e) => { if (e.key === "Enter") { const f = PLACES.find(matches); if (f) select(f.id); } });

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
      q(".cm-card").classList.add("open");
      focusPlace(true);
    }
    function closeCard() {
      sel = null;
      paint();
      q(".cm-card").classList.remove("open");
    }
    q(".cm-close").onclick = () => {
      closeCard();
      mode = "overview";
      moveTo(overview.center, overview.zoom, true);
    };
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
    setInterval(paint, 60000);                       // re-check live events every minute
    return { select, layout, stop() {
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
          <div class="cm-stats"><span class="cm-dist"></span><span class="cm-time"></span><span class="cm-note"></span></div>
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

  async function route() {
    const { ev, dest } = cur, n = ++seq, from = mq(".cm-from").value;
    const setStats = (d, t, note) => { mq(".cm-dist").textContent = d; mq(".cm-time").textContent = t; mq(".cm-note").textContent = note || ""; };
    layers.clearLayers();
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
    L.circleMarker([a.lat, a.lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#00d2ff", fillOpacity: 1 }).addTo(layers);
    L.marker([dest.lat, dest.lng], { icon: pinIcon(dest, true, isLive(ev.id)) }).addTo(layers);

    let pts = null, meters = 0, estimated = false;
    try {
      const r = await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a.lng},${a.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`);
      const j = await r.json();
      if (j.routes && j.routes[0]) { pts = j.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]); meters = j.routes[0].distance; }
    } catch (e) {}
    if (n !== seq) return;
    if (!pts) { pts = [[a.lat, a.lng], [dest.lat, dest.lng]]; meters = haversine(a, dest); estimated = true; }
    L.polyline(pts, { color: "#ffb21a", weight: 10, opacity: 0.25 }).addTo(layers);
    L.polyline(pts, { color: "#ffb21a", weight: 4, dashArray: estimated ? "6 8" : null }).addTo(layers);
    mmap.fitBounds(L.latLngBounds(pts).pad(0.3));
    setStats(meters >= 1000 ? (meters / 1000).toFixed(1) + " km" : Math.round(meters) + " m",
      "🚶 " + Math.max(1, Math.round(meters / 80)) + " min walk",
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
      base = drawBase(mmap, modal);
      layers = L.layerGroup().addTo(mmap);
    }
    base();
    mmap.invalidateSize();
    mmap.setView([dest.lat, dest.lng], 17);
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
