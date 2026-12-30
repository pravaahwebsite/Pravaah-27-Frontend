/* PRAVAAH | Kairos: Worlds Unbound
   Scroll = travel through time. Amber -> cyan -> violet tunnel, a working 3D clock beside the calendar,
   and a draggable carousel ring of photo cards around a wireframe globe for the highlights. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;


  // Photos are loaded from local compressed assets: 512px thumbnails for 3D textures, compressed 1400px for lightbox.
  var BASE = 'assets/Events_images/lastyear/';
  var THUMB_BASE = 'assets/Events_images/lastyear/thumbs/';
  var PHOTOS = [
    ['StarNight_gallery.jpg', 'Star Night'],
    ['fashionshow_gallery.jpg', 'Fashion Show'],
    ['StreetDanceBattle_gallery.jpg', 'Street Dance Battle'],
    ['Classical_Inaugural.jpg', 'Classical Inaugural'],
    ['Tamasha_gallery.jpg', 'Tamasha'],
    ['shirtpaint.png', 'Shirt Painting'],
    ['informal night.JPG', 'Informal Night'],
    ['RoboRace.jpg', 'Robo Race'],
    ['robo soccor.JPG', 'Robo Soccer'],
    ['RoboWars_gallery.jpg', 'Robo Wars'],
    ['ISRO Exhibition.JPG', 'ISRO Exhibition'],
    ['Trekkon_events.JPG', 'Trekkon'],
    ['Innovation Expo_gallery.JPG', 'Innovation Expo'],
    ['Guest Talk.JPG', 'Guest Talk'],
    ['Marcatus.JPG', 'Marcatus']
  ];
  function thumbSrcFor(filename) {
    return THUMB_BASE + encodeURIComponent(filename.replace(/\.[^.]+$/, '.jpg'));
  }
  var openPhoto = function () {};
  var setHlHeadingOpen = function () {}; // set by initHighlights: show/hide "Highlights of 2K26" heading

  initNav();
  initCalendar();
  initHighlights();
  initScene();

  /* =========================================================
     Nav, title tilt
     ========================================================= */
  var globeScreenPos = null; // set by initScene: where the photo globe sits on screen right now

  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = nav.querySelector('.nav-toggle');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('#nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Title tilts and its 3D extrusion shifts with the pointer
    var title = document.getElementById('title');
    if (!reduceMotion && finePointer) {
      window.addEventListener('pointermove', function (e) {
        var nx = e.clientX / window.innerWidth * 2 - 1;
        var ny = e.clientY / window.innerHeight * 2 - 1;
        title.style.setProperty('--ry', (nx * 9).toFixed(2) + 'deg');
        title.style.setProperty('--rx', (-ny * 6).toFixed(2) + 'deg');
        title.style.setProperty('--dx', (-nx * 3.5).toFixed(2));
        title.style.setProperty('--dy', (3 - ny * 2.5).toFixed(2));
      });
    }

    // Scroll cue ("Scroll to travel through time"): only shown on first entry,
    // and fades away smoothly as the calendar centers in view on scroll.
    var scrollCue = document.querySelector('.scroll-cue');
    var calSection = document.getElementById('calendar');
    if (scrollCue && calSection && !document.documentElement.classList.contains('scroll-cue-hidden')) {
      var cueDismissed = false;
      function updateScrollCue() {
        if (cueDismissed) return;
        if (!document.body.classList.contains('portal-entered') &&
            !document.documentElement.classList.contains('portal-entered-fast')) {
          return;
        }
        var calRect = calSection.getBoundingClientRect();
        if (calRect.height <= 0) return;
        var startTop = calSection.offsetTop;
        var progress = startTop > 0 ? Math.max(0, Math.min(1, 1 - calRect.top / startTop)) : 1;
        scrollCue.style.opacity = (1 - progress).toFixed(3);
        if (progress >= 0.99) {
          cueDismissed = true;
          scrollCue.style.opacity = '0';
          document.documentElement.classList.add('scroll-cue-hidden');
          try { sessionStorage.setItem('scrollCueSeen', 'true'); } catch (e) {}
          window.removeEventListener('scroll', updateScrollCue);
          window.removeEventListener('resize', updateScrollCue);
        }
      }
      window.addEventListener('scroll', updateScrollCue, { passive: true });
      window.addEventListener('resize', updateScrollCue, { passive: true });
      updateScrollCue();
    }
  }

  /* =========================================================
     Fest calendar
     ========================================================= */
  function initCalendar() {
    // EDIT THIS: year, months, and event dates (key format YYYY-MM-DD).
    // A value is either just the event name, or { name, time, venue, about } (all but name optional).
    var CAL_YEAR = 2026;
    var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
    var FULL = ['January', 'February', 'March', 'April', 'May', 'June'];
    var WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    var EVENTS = {
      '2026-01-15': [
        { name: 'Fest Inauguration', time: '10:00 AM', venue: 'Main Auditorium', category: 'cultural', badge: 'CULTURAL', action: 'View Details', href: 'events.html', dayLabel: 'DAY 1' },
        { name: 'Robo-Strike 2.0', time: '01:30 PM', venue: 'Tech Pavilion', category: 'technical', badge: 'TECHNICAL', action: 'Register', href: 'register.html' },
        { name: 'Cosmic Concert', time: '05:30 PM', venue: 'Open Air Arena', category: 'mega', badge: 'MEGA EVENT', action: 'Book Ticket', href: 'register.html' }
      ],
      '2026-01-16': [
        { name: 'Tech Workshop', time: '11:00 AM', venue: 'Tech Pavilion', category: 'technical', badge: 'TECHNICAL', action: 'Register', href: 'register.html', dayLabel: 'DAY 2' }
      ],
      '2026-01-26': { name: 'Event name goes here', time: 'TBA', venue: 'Main Campus', category: 'cultural', badge: 'CULTURAL', action: 'View Details', href: 'events.html' }
    };

    var tabs = document.getElementById('tabs');
    var tabGlow = document.getElementById('tab-glow');
    var cal = document.getElementById('cal');
    var dial = document.getElementById('dial');
    var daysEl = document.getElementById('days');
    var dialCenterDate = document.getElementById('dial-center-date');
    var dialCenterSub = document.getElementById('dial-center-sub');
    var hud = document.getElementById('hud');
    var hudTag = document.getElementById('hud-tag');
    var hudDate = document.getElementById('hud-date');
    var hudList = document.getElementById('hud-list');
    var calCountEl = document.getElementById('cal-count');
    var floatBackdrop = document.getElementById('cal-float-backdrop');
    var floatCard = document.getElementById('cal-float');
    var floatTag = document.getElementById('cal-float-tag');
    var floatDate = document.getElementById('cal-float-date');
    var floatList = document.getElementById('cal-float-list');
    var floatClose = document.getElementById('cal-float-close');
    var mobileCalMQ = window.matchMedia('(max-width: 900px)');
    var clockTicksEl = document.getElementById('clock-ticks');
    var clockDateEl = document.getElementById('clock-date');

    // Build 60 clock ticks inside the dial SVG
    if (clockTicksEl) {
      var svgNS = 'http://www.w3.org/2000/svg';
      for (var tk = 0; tk < 60; tk++) {
        var an = tk / 60 * Math.PI * 2;
        var isQuarter = tk % 15 === 0;
        var isMajor = tk % 5 === 0;
        var r1 = isQuarter ? 42.5 : (isMajor ? 45 : 48.2);
        var r2 = isQuarter ? 59.5 : (isMajor ? 57.5 : 55.2);
        var line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', (Math.sin(an) * r1).toFixed(2));
        line.setAttribute('y1', (-Math.cos(an) * r1).toFixed(2));
        line.setAttribute('x2', (Math.sin(an) * r2).toFixed(2));
        line.setAttribute('y2', (-Math.cos(an) * r2).toFixed(2));
        line.setAttribute('stroke', isQuarter ? '#c4b5fd' : (isMajor ? '#a78bfa' : '#8b98c9'));
        line.setAttribute('stroke-width', isQuarter ? '1.35' : (isMajor ? '1.1' : '0.65'));
        line.setAttribute('stroke-opacity', isQuarter ? '0.96' : (isMajor ? '0.88' : '0.52'));
        clockTicksEl.appendChild(line);
      }
    }

    /* Two angles drive everything (degrees, clockwise from 12 o'clock):
       rot  = how far the ring of dates has been spun
       hand = where the clock's long hand points (the sun never moves)
       The selected date is whichever node the hand is pointing at. */
    var monthIdx = 0, count = 31, step = 360 / 31;
    var rot = 0, rotTarget = null, hand = 0, handTarget = null;
    var nodes = [], lastSel = 0, hasEvents = false, preview = null, raf = 0;
    var down = false, dragging = false, moved = false, startX = 0, startY = 0, lastA = 0;

    function pad(n) { return n < 10 ? '0' + n : String(n); }
    function eventsOn(d) {
      var v = EVENTS[CAL_YEAR + '-' + pad(monthIdx + 1) + '-' + pad(d)];
      if (!v) return [];
      var arr = Array.isArray(v) ? v : [v];
      return arr.map(function (item) {
        return typeof item === 'string' ? { name: item } : item;
      });
    }
    function dayAt(angle) {      // which date sits at this angle of the ring
      var i = Math.round((angle - rot) / step);
      return ((i % count) + count) % count + 1;
    }
    function nodeAngle(d) { return (d - 1) * step + rot; }
    function nearest(t, ref) { return t + Math.round((ref - t) / 360) * 360; }   // same angle, closest turn to ref

    var CLOCK_ICON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    var PIN_ICON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>';

    function categoryFor(ev, idx) {
      if (ev && ev.category) return ev.category;
      var fallbacks = ['cultural', 'technical', 'mega'];
      return fallbacks[idx % fallbacks.length];
    }

    function badgeFor(cat, ev) {
      if (ev && ev.badge) return ev.badge;
      if (cat === 'technical') return 'TECHNICAL';
      if (cat === 'mega') return 'MEGA EVENT';
      return 'CULTURAL';
    }

    function actionFor(cat, ev) {
      if (ev && ev.action) return { label: ev.action, href: ev.href || 'events.html' };
      if (cat === 'technical') return { label: 'Register', href: 'register.html' };
      if (cat === 'mega') return { label: 'Book Ticket', href: 'register.html' };
      return { label: 'View Details', href: 'events.html' };
    }

    function showHud(d, animate) {
      var list = eventsOn(d);
      var wd = WEEKDAYS[new Date(CAL_YEAR, monthIdx, d).getDay()];
      var dayLabel = list.reduce(function (found, item) { return found || item.dayLabel || ''; }, '');
      if (dialCenterDate) dialCenterDate.textContent = d + ' ' + MONTHS[monthIdx] + ' ' + CAL_YEAR;
      if (dialCenterSub) dialCenterSub.textContent = dayLabel ? (wd + ' \u2022 ' + dayLabel) : wd;

      hud.classList.toggle('event', list.length > 0);
      if (hudDate) hudDate.textContent = d + ' ' + MONTHS[monthIdx] + ' \u2022 EVENTS';
      if (hudTag) {
        hudTag.textContent = list.length
          ? (list.length + (list.length === 1 ? ' EVENT SCHEDULED' : ' EVENTS SCHEDULED'))
          : '0 EVENTS SCHEDULED';
      }

      if (hudList) {
        hudList.innerHTML = '';
        if (list.length) {
          list.forEach(function (ev, idx) {
            var cat = categoryFor(ev, idx);
            var act = actionFor(cat, ev);
            var card = document.createElement('article');
            card.className = 'ev-card cat-' + cat;

            var top = document.createElement('div');
            top.className = 'ev-card-top';
            var timeEl = document.createElement('span');
            timeEl.className = 'ev-card-time';
            timeEl.innerHTML = CLOCK_ICON_SVG + '<span></span>';
            timeEl.querySelector('span').textContent = ev.time || 'TBA';
            var badge = document.createElement('span');
            badge.className = 'ev-card-badge';
            badge.textContent = badgeFor(cat, ev);
            top.appendChild(timeEl);
            top.appendChild(badge);

            var title = document.createElement('h4');
            title.className = 'ev-card-title';
            title.textContent = ev.name;

            var bottom = document.createElement('div');
            bottom.className = 'ev-card-bottom';
            var venueEl = document.createElement('span');
            venueEl.className = 'ev-card-venue';
            venueEl.innerHTML = PIN_ICON_SVG + '<span></span>';
            venueEl.querySelector('span').textContent = ev.venue || ev.about || 'Details coming soon';
            var btn = document.createElement('a');
            btn.className = 'ev-card-btn';
            btn.href = act.href;
            btn.textContent = act.label;
            bottom.appendChild(venueEl);
            bottom.appendChild(btn);

            card.appendChild(top);
            card.appendChild(title);
            card.appendChild(bottom);
            hudList.appendChild(card);
          });
        } else {
          var emptyCard = document.createElement('article');
          emptyCard.className = 'ev-card ev-card--empty';
          var emptyTitle = document.createElement('h4');
          emptyTitle.className = 'ev-card-title';
          emptyTitle.textContent = hasEvents ? 'No events on this date' : 'No events announced yet';
          var emptyVenue = document.createElement('span');
          emptyVenue.className = 'ev-card-venue';
          emptyVenue.textContent = hasEvents ? 'Click or drag the dial to select a glowing date.' : 'Check back soon for the full schedule.';
          emptyCard.appendChild(emptyTitle);
          emptyCard.appendChild(emptyVenue);
          hudList.appendChild(emptyCard);
        }
      }

      if (animate && !reduceMotion) {
        hud.classList.remove('swap');
        void hud.offsetWidth; // restart the fade-in
        hud.classList.add('swap');
      }
    }

    function updateMobileCount(total) {
      if (!calCountEl) return;
      calCountEl.classList.toggle('has-events', total > 0);
      calCountEl.innerHTML = '<strong>' + total + '</strong><span>' + (total === 1 ? 'Event' : 'Events') + '</span>';
    }

    function closeMobileFloat() {
      if (floatBackdrop) floatBackdrop.hidden = true;
    }

    function openMobileFloat(d) {
      if (!floatBackdrop || !mobileCalMQ.matches) return;
      var list = eventsOn(d);
      floatCard.classList.toggle('event', list.length > 0);
      floatTag.textContent = list.length ? (list.length + (list.length === 1 ? ' Event' : ' Events')) : 'No Events';
      floatDate.textContent = d + ' ' + MONTHS[monthIdx] + ' ' + CAL_YEAR;
      floatList.innerHTML = '';
      if (list.length) {
        list.forEach(function (ev) {
          var item = document.createElement('div');
          item.className = 'cal-float-item';
          var name = document.createElement('p');
          name.className = 'cal-float-name';
          name.textContent = ev.name;
          item.appendChild(name);
          var metaText = [ev.time, ev.venue].filter(Boolean).join('  \u00B7  ') || ev.about || 'Details coming soon';
          var meta = document.createElement('p');
          meta.className = 'cal-float-meta';
          meta.textContent = metaText;
          item.appendChild(meta);
          floatList.appendChild(item);
        });
      } else {
        var empty = document.createElement('p');
        empty.className = 'cal-float-empty';
        empty.textContent = 'No events scheduled on this date.';
        floatList.appendChild(empty);
      }
      floatBackdrop.hidden = false;
    }

    function openMobileMonthFloat() {
      if (!floatBackdrop || !mobileCalMQ.matches) return;
      var all = [];
      for (var d = 1; d <= count; d++) {
        eventsOn(d).forEach(function (ev) {
          all.push({ day: d, ev: ev });
        });
      }
      floatCard.classList.toggle('event', all.length > 0);
      floatTag.textContent = all.length + (all.length === 1 ? ' Event' : ' Events');
      floatDate.textContent = FULL[monthIdx].toUpperCase() + ' ' + CAL_YEAR;
      floatList.innerHTML = '';
      if (all.length) {
        all.forEach(function (entry) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cal-float-item cal-float-item--link';
          var dayTag = document.createElement('span');
          dayTag.className = 'cal-float-item-day';
          dayTag.textContent = entry.day + ' ' + MONTHS[monthIdx];
          btn.appendChild(dayTag);
          var name = document.createElement('p');
          name.className = 'cal-float-name';
          name.textContent = entry.ev.name;
          btn.appendChild(name);
          var metaText = [entry.ev.time, entry.ev.venue].filter(Boolean).join('  \u00B7  ') || entry.ev.about || 'Details coming soon';
          var meta = document.createElement('p');
          meta.className = 'cal-float-meta';
          meta.textContent = metaText;
          btn.appendChild(meta);
          btn.addEventListener('click', function () {
            closeMobileFloat();
            selectDay(entry.day);
          });
          floatList.appendChild(btn);
        });
      } else {
        var empty = document.createElement('p');
        empty.className = 'cal-float-empty';
        empty.textContent = 'No events announced for this month yet.';
        floatList.appendChild(empty);
      }
      floatBackdrop.hidden = false;
    }

    if (calCountEl) calCountEl.addEventListener('click', openMobileMonthFloat);
    if (floatClose) floatClose.addEventListener('click', closeMobileFloat);
    if (floatBackdrop) {
      floatBackdrop.addEventListener('click', function (e) {
        if (e.target === floatBackdrop) closeMobileFloat();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && floatBackdrop && !floatBackdrop.hidden) closeMobileFloat();
    });
    window.addEventListener('resize', function () {
      if (!mobileCalMQ.matches) closeMobileFloat();
    });

    // lay the dates out on the ring, aim the 3D hand, and update the selection
    function place() {
      for (var i = 0; i < nodes.length; i++) {
        var th = nodeAngle(nodes[i].d) * Math.PI / 180;
        nodes[i].el.style.left = (50 + 41 * Math.sin(th)).toFixed(2) + '%';
        nodes[i].el.style.top = (50 - 41 * Math.cos(th)).toFixed(2) + '%';
      }
      if (clockDateEl) clockDateEl.setAttribute('transform', 'rotate(' + hand.toFixed(2) + ')');
      var sel = dayAt(hand);
      if (sel !== lastSel) {
        if (lastSel && nodes[lastSel - 1]) nodes[lastSel - 1].el.classList.remove('on');
        nodes[sel - 1].el.classList.add('on');
        lastSel = sel;
        if (preview === null) showHud(sel, false);
      }
    }

    function run() {
      if (reduceMotion) {
        if (rotTarget !== null) { rot = rotTarget; rotTarget = null; }
        if (handTarget !== null) { hand = handTarget; handTarget = null; }
        place();
        if (preview === null) showHud(dayAt(hand), false);
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function tick() {
      raf = 0;
      if (dragging) return;
      var busy = false;
      if (rotTarget !== null) {
        rot += (rotTarget - rot) * 0.16;
        if (Math.abs(rotTarget - rot) < 0.04) { rot = rotTarget; rotTarget = null; } else busy = true;
      }
      if (handTarget !== null) {
        hand += (handTarget - hand) * 0.14;
        if (Math.abs(handTarget - hand) < 0.04) { hand = handTarget; handTarget = null; } else busy = true;
      }
      place();
      if (busy) raf = requestAnimationFrame(tick);
      else if (preview === null) showHud(dayAt(hand), true);
    }

    // aim the hand at a date (the ring stays where it is)
    function selectDay(d) {
      rotTarget = null;
      handTarget = nearest(nodeAngle(d), hand);
      run();
    }
    function stepBy(n) {
      var cur = dayAt(handTarget !== null ? handTarget : hand);
      selectDay(((cur - 1 + n) % count + count) % count + 1);
    }

    // Drag the ring by angle around its centre; the hand stays put, so dates sweep under it
    function angleAt(e) {
      var r = dial.getBoundingClientRect();
      return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI;
    }
    dial.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      down = true; moved = false; startX = e.clientX; startY = e.clientY; lastA = angleAt(e);
      rotTarget = null; handTarget = null;
    });
    dial.addEventListener('pointermove', function (e) {
      if (!down) return;
      if (!moved) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) < 6) return;
        moved = true; dragging = true;
        dial.classList.add('drag');
        dial.setPointerCapture(e.pointerId);
        lastA = angleAt(e);
      }
      var a = angleAt(e), da = a - lastA;
      if (da > 180) da -= 360;
      if (da < -180) da += 360;
      rot += da; lastA = a;
      place();
    });
    function endDrag() {
      if (!down) return;
      down = false;
      if (dragging) {
        dragging = false;
        dial.classList.remove('drag');
        var sel = dayAt(hand);                       // lock onto the date under the hand
        rotTarget = nearest(hand - (sel - 1) * step, rot);
        run();
      }
    }
    dial.addEventListener('pointerup', endDrag);
    dial.addEventListener('pointercancel', endDrag);
    dial.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); }
    });
    document.getElementById('cal-prev').addEventListener('click', function () { stepBy(-1); });
    document.getElementById('cal-next').addEventListener('click', function () { stepBy(1); });

    function moveGlow() {
      var sel = tabs.querySelector('.tab[aria-selected="true"]');
      if (!sel) return;
      tabGlow.style.width = sel.offsetWidth + 'px';
      tabGlow.style.transform = 'translateX(' + sel.offsetLeft + 'px)';
    }

    function render(mi, animate) {
      monthIdx = mi;
      count = new Date(CAL_YEAR, mi + 1, 0).getDate();
      step = 360 / count;
      Array.prototype.forEach.call(tabs.querySelectorAll('.tab'), function (b) {
        b.setAttribute('aria-selected', String(b.dataset.m === String(mi)));
      });
      moveGlow();

      closeMobileFloat();
      daysEl.innerHTML = '';
      nodes = [];
      lastSel = 0;
      preview = null;
      var firstEvent = 0;
      var monthEventCount = 0;
      for (var d = 1; d <= count; d++) {
        var evList = eventsOn(d);
        var ev = evList.length ? evList[0] : null;
        monthEventCount += evList.length;
        var el = document.createElement('button');
        el.type = 'button';
        el.className = 'node' + (ev ? ' event cat-' + categoryFor(ev, 0) : '');
        el.setAttribute('aria-label', d + ' ' + FULL[mi] + (ev ? ': ' + ev.name : ''));
        if (!ev) el.tabIndex = -1;
        else if (!firstEvent) firstEvent = d;
        var sp = document.createElement('span');
        sp.style.setProperty('--i', String(d));
        sp.textContent = d;
        el.appendChild(sp);
        (function (day, isEvent) {
          if (isEvent) {
            el.addEventListener('mouseenter', function () { preview = day; showHud(day, true); });
            el.addEventListener('focus', function () { preview = day; showHud(day, true); });
            var leave = function () { preview = null; showHud(dayAt(hand), true); };
            el.addEventListener('mouseleave', leave);
            el.addEventListener('blur', leave);
          }
          el.addEventListener('click', function () {
            if (!moved) {
              preview = null;
              selectDay(day);
              if (mobileCalMQ.matches) openMobileFloat(day);
            }
          });
        })(d, !!ev);
        daysEl.appendChild(el);
        nodes.push({ d: d, el: el });
      }
      hasEvents = firstEvent > 0;
      updateMobileCount(monthEventCount);

      rot = 0; rotTarget = null; hand = 0; handTarget = null;
      place();
      if (firstEvent > 1) selectDay(firstEvent);   // the hand sweeps round to the first event of the month

      if (animate && !reduceMotion) {
        cal.classList.remove('flip');
        void cal.offsetWidth; // restart the flip animation
        cal.classList.add('flip');
      }
    }

    MONTHS.forEach(function (m, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab';
      b.setAttribute('role', 'tab');
      b.dataset.m = String(i);
      b.textContent = m;
      b.addEventListener('click', function () { render(i, true); });
      tabs.appendChild(b);
    });
    window.addEventListener('resize', moveGlow);
    window.addEventListener('load', moveGlow);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveGlow);
    render(0, false);

    // Match Highlights' exact scroll architecture: keep the calendar position:fixed at dead centre
    // with ZERO position toggling (eliminates every vertical jump/jitter while scrolling),
    // ease zoom scale smoothly with dt-based curve, and scroll it upward with `excess` once passed.
    var calSection = document.getElementById('calendar');
    var calWrap = calSection ? calSection.querySelector('.cal-wrap') : null;
    if (calSection && calWrap && !reduceMotion) {
      var endScroll = 0, measured = false, zoomRaf = 0, isPinned = false;
      var pCur = 0, pTarget = 0, lastTs = 0, lastExcess = -1;
      function measureCalScroll() {
        var vh = window.innerHeight || 1;
        if (isPinned) {
          calWrap.classList.remove('cal-zoom-fixed');
          isPinned = false;
        }
        calWrap.style.transform = '';
        calWrap.style.visibility = '';
        calSection.style.height = '';
        var sr = calSection.getBoundingClientRect();
        if (sr.height <= 0) return false;
        calSection.style.height = sr.height + 'px';
        var wr = calWrap.getBoundingClientRect();
        var wrapCenterDoc = wr.top + window.scrollY + wr.height / 2;
        endScroll = Math.max(1, wrapCenterDoc - vh / 2);
        calWrap.classList.add('cal-zoom-fixed');
        isPinned = true;
        measured = true;
        return true;
      }
      function applyCalZoom(y, p) {
        var vh = window.innerHeight || 1;
        var excess = Math.max(0, y - endScroll);
        if (excess > vh * 1.4) {
          calWrap.style.visibility = 'hidden';
          calWrap.style.pointerEvents = 'none';
          return;
        }
        calWrap.style.visibility = 'visible';
        var dist = (1 - p) * 300 + 34;
        var scale = 34 / dist;
        var opacity = p <= 0.01 ? 0 : Math.min(1, p * 2.5);
        var tx = excess > 0
          ? 'translate3d(-50%, calc(-50% - ' + excess.toFixed(1) + 'px), 0) scale(' + scale.toFixed(4) + ')'
          : 'translate3d(-50%, -50%, 0) scale(' + scale.toFixed(4) + ')';
        calWrap.style.transform = tx;
        calWrap.style.opacity = opacity.toFixed(3);
        calWrap.style.pointerEvents = p >= 0.9 ? 'auto' : 'none';
        lastExcess = excess;
      }
      function stepCalZoom(ts) {
        zoomRaf = 0;
        if (calSection.offsetHeight <= 0) return;
        if (!measured && !measureCalScroll()) return;
        var dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
        lastTs = ts;
        var y = window.scrollY;
        pTarget = Math.max(0, Math.min(1, y / endScroll));
        var ease = 1 - Math.pow(0.02, dt);
        pCur += (pTarget - pCur) * ease;
        var done = Math.abs(pTarget - pCur) < 0.0008;
        if (done) pCur = pTarget;
        applyCalZoom(y, pCur);
        if (!done) {
          zoomRaf = requestAnimationFrame(stepCalZoom);
        } else {
          lastTs = 0;
        }
      }
      function onCalScroll() {
        if (calSection.offsetHeight <= 0) return;
        if (!measured && !measureCalScroll()) return;
        var y = window.scrollY;
        pTarget = Math.max(0, Math.min(1, y / endScroll));
        var excess = Math.max(0, y - endScroll);
        if (excess !== lastExcess) applyCalZoom(y, pCur);
        if (!zoomRaf) {
          lastTs = performance.now();
          zoomRaf = requestAnimationFrame(stepCalZoom);
        }
      }
      function resetCalMeasure() {
        if (!measureCalScroll()) return;
        var y = window.scrollY;
        pTarget = Math.max(0, Math.min(1, y / endScroll));
        pCur = pTarget;
        lastTs = 0;
        lastExcess = -1;
        applyCalZoom(y, pCur);
      }
      window.addEventListener('scroll', onCalScroll, { passive: true });
      window.addEventListener('resize', resetCalMeasure, { passive: true });
      window.addEventListener('load', resetCalMeasure);
      if (document.body) {
        new MutationObserver(function () {
          if (!measured && calSection.offsetHeight > 0) resetCalMeasure();
        }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
      if (measureCalScroll()) {
        pTarget = Math.max(0, Math.min(1, window.scrollY / endScroll));
        pCur = pTarget;
        applyCalZoom(window.scrollY, pCur);
      }
    }
  }

  /* =========================================================
     Highlights: 3D photo ring (CSS 3D, drag / swipe / scroll / arrows)
     ========================================================= */
  function initHighlights() {
    // Heading flies out of the photo globe and opens from its centre only after the photos arrive at the centre position
    (function () {
      var h = document.getElementById('hl-heading');
      if (!h) return;
      var isOpen = false;
      function play() {
        if (isOpen) return;
        isOpen = true;
        var hr = h.getBoundingClientRect();
        var p = globeScreenPos ? globeScreenPos() : null;
        var ox = p ? p.x - (hr.left + hr.width / 2) : 0;
        var oy = p ? p.y - (hr.top + hr.height / 2) : 0;
        h.style.setProperty('--ox', ox.toFixed(1) + 'px');
        h.style.setProperty('--oy', oy.toFixed(1) + 'px');
        h.classList.remove('open'); void h.offsetWidth; h.classList.add('open');
      }
      function hide() {
        if (!isOpen) return;
        isOpen = false;
        h.classList.remove('open');
      }
      setHlHeadingOpen = function (open) {
        if (open) play(); else hide();
      };
      // Without Three.js, show heading immediately on the fallback photo grid
      if (!window.THREE) play();
    })();
    var stage = document.getElementById('stage');
    var lb = document.getElementById('lightbox');
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('figcaption');

    openPhoto = function (i) {
      lbImg.src = BASE + encodeURIComponent(PHOTOS[i][0]);
      lbImg.alt = PHOTOS[i][1];
      lbCap.textContent = PHOTOS[i][1];
      lb.hidden = false;
    };
    function close() { lb.hidden = true; lbImg.removeAttribute('src'); }
    lb.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });

    // Without Three.js, show a plain photo grid instead of the 3D orbit
    if (!window.THREE) {
      stage.classList.add('fallback');
      PHOTOS.forEach(function (p, i) {
        var img = document.createElement('img');
        img.src = thumbSrcFor(p[0]);
        img.alt = p[1];
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('click', function () { openPhoto(i); });
        stage.appendChild(img);
      });
    }
  }

  /* =========================================================
     3D scene: time tunnel + working clock
     ========================================================= */
  function initScene() {
    if (!window.THREE) return;

    var canvas = document.getElementById('scene');
    var mobile = window.innerWidth < 800;
    var dpr = window.devicePixelRatio || 1;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: !mobile && dpr <= 1.5,
        powerPreference: 'high-performance'
      });
    } catch (err) { setHlHeadingOpen(true); return; }

    var TOTAL = 300;
    var TAU = Math.PI * 2;

    renderer.setPixelRatio(Math.min(dpr, mobile ? 2 : 1.5));
    renderer.setClearColor(0x05030f, 1);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05030f, 0.010);
    var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 900);

    var STOPS = [new THREE.Color('#ffb347'), new THREE.Color('#22d3ee'), new THREE.Color('#b57bff')];
    function colorAt(t) {
      t = Math.min(Math.max(t, 0), 1) * 2;
      var i = Math.min(Math.floor(t), 1);
      return STOPS[i].clone().lerp(STOPS[i + 1], t - i);
    }
    function makeSpriteTexture() {
      var c = document.createElement('canvas');
      c.width = c.height = 64;
      var g = c.getContext('2d');
      var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.4, 'rgba(255,255,255,0.35)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }
    var dotTex = makeSpriteTexture();
    function glowSprite(color, size, opacity) {
      var s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: dotTex, color: color, transparent: true, opacity: opacity,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      s.scale.set(size, size, 1);
      return s;
    }

    /* ---------- tunnel ---------- */
    var tunnel = new THREE.Group();
    scene.add(tunnel);
    var RINGS = mobile ? 36 : 56, GAP = TOTAL / RINGS * (56 * 5.9 / TOTAL), rings = [];
    for (var i = 0; i < RINGS; i++) {
      var hex = i % 3 === 0;
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(10 + (i % 2) * 1.2, hex ? 0.07 : 0.04, hex ? 6 : 8, hex ? 6 : 72),
        new THREE.MeshBasicMaterial({
          color: colorAt(i * GAP / TOTAL), transparent: true, opacity: hex ? 0.9 : 0.5,
          blending: THREE.AdditiveBlending, depthWrite: false
        })
      );
      ring.position.z = -i * GAP;
      ring.rotation.z = i * 0.21;
      ring.userData.hex = hex;
      ring.userData.dir = i % 2 ? 1 : -1;
      tunnel.add(ring);
      rings.push(ring);
    }
    for (var k = 0; k < 8; k++) {
      var a = k / 8 * TAU, x = Math.cos(a) * 10.6, y = Math.sin(a) * 10.6;
      var lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.Float32BufferAttribute([x, y, 20, x, y, -340], 3));
      var c0 = colorAt(0), c1 = colorAt(1);
      lg.setAttribute('color', new THREE.Float32BufferAttribute([c0.r, c0.g, c0.b, c1.r, c1.g, c1.b], 3));
      tunnel.add(new THREE.Line(lg, new THREE.LineBasicMaterial({
        vertexColors: true, transparent: true, opacity: 0.28,
        blending: THREE.AdditiveBlending, depthWrite: false
      })));
    }

    /* ---------- particles ---------- */
    var N = mobile ? 550 : 1400;
    var pPos = new Float32Array(N * 3), pCol = new Float32Array(N * 3);
    var white = new THREE.Color(1, 1, 1);
    for (var n = 0; n < N; n++) {
      var ang = Math.random() * TAU;
      var rad = 2.5 + Math.pow(Math.random(), 0.6) * 48;
      var zz = 20 - Math.random() * (TOTAL + 120);
      pPos[n * 3] = Math.cos(ang) * rad;
      pPos[n * 3 + 1] = Math.sin(ang) * rad;
      pPos[n * 3 + 2] = zz;
      var col = colorAt(-zz / TOTAL).lerp(white, Math.random() * 0.5);
      pCol[n * 3] = col.r; pCol[n * 3 + 1] = col.g; pCol[n * 3 + 2] = col.b;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
      size: 0.55, map: dotTex, vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending
    })));

    var BG = mobile ? 300 : 750, bgPos = new Float32Array(BG * 3);
    for (var b = 0; b < BG; b++) {
      var u = Math.random() * 2 - 1, th = Math.random() * TAU, rr = Math.sqrt(1 - u * u);
      bgPos[b * 3] = Math.cos(th) * rr * 400;
      bgPos[b * 3 + 1] = u * 400;
      bgPos[b * 3 + 2] = Math.sin(th) * rr * 400;
    }
    var bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    var bgStars = new THREE.Points(bgGeo, new THREE.PointsMaterial({
      size: 1.6, map: dotTex, color: 0xbfc8ff, transparent: true, opacity: 0.8,
      sizeAttenuation: false, fog: false, depthWrite: false
    }));
    scene.add(bgStars);

    var vanish = glowSprite(0x7a5cff, 110, 0.4);
    vanish.position.z = -TOTAL - 60;
    scene.add(vanish);

    /* ---------- highlights: photo cubes orbiting a wireframe globe ---------- */
    var D = 34;
    var stageEl = document.getElementById('stage');
    var orbit = new THREE.Group();
    var spin = new THREE.Group();
    var orbitV = new THREE.Vector3();
    function placeOrbit() {
      var dist = (1 - cur) * TOTAL + D;
      orbitV.set(0, 0, -dist);
      orbit.position.copy(camera.localToWorld(orbitV));
      orbit.quaternion.copy(camera.quaternion);
      orbit.updateMatrixWorld();
    }
    globeScreenPos = function () {
      var v = new THREE.Vector3();
      orbit.getWorldPosition(v);
      v.project(camera);
      return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight };
    };
    orbit.add(spin);
    scene.add(orbit);

    var globeWire = new THREE.Mesh(new THREE.IcosahedronGeometry(5.5, 1),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.6 }));
    var globeCore = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 0),
      new THREE.MeshBasicMaterial({ color: 0x0e7490, transparent: true, opacity: 0.35 }));
    var globeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(globeCore.geometry),
      new THREE.LineBasicMaterial({ color: 0xcffafe }));
    spin.add(globeWire, globeCore, globeEdges, glowSprite(0x22d3ee, 32, 0.45));

    // Small wireframe cubes drifting close to the globe
    var debris = [];
    for (var q = 0; q < 14; q++) {
      var ds = 0.35 + Math.random() * 0.35;
      var dm = new THREE.Mesh(new THREE.BoxGeometry(ds, ds, ds),
        new THREE.MeshBasicMaterial({ color: q % 3 ? 0x67e8f9 : 0xffd37a, wireframe: true }));
      dm.userData = { r: 6.6 + Math.random() * 2, sp: 0.25 + Math.random() * 0.45, ph: Math.random() * TAU };
      spin.add(dm);
      debris.push(dm);
    }

    /* Photo cards stand in a ring around the globe, facing outward (like a carousel).
       The card at the front is enlarged and glows; its name sits under it. */
    var CARD_W = 5.6, CARD_H = 4.0, CARD_ASPECT = CARD_W / CARD_H;
    var RING_R = 18, RING_Y = 2.5, RING_TILT = 0.2, MAX_CARD_SCALE = 1.60;
    var N = PHOTOS.length, STEP = TAU / N, AUTO = 0.12;

    function placeholderTex(label) {
      var c = document.createElement('canvas');
      c.width = 358; c.height = 256;
      var g = c.getContext('2d');
      var gr = g.createLinearGradient(0, 0, 358, 256);
      gr.addColorStop(0, '#0b2a3a');
      gr.addColorStop(1, '#2a0f55');
      g.fillStyle = gr;
      g.fillRect(0, 0, 358, 256);
      g.fillStyle = '#e8fbff';
      g.font = '600 24px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(label, 179, 128);
      return new THREE.CanvasTexture(c);
    }
    var loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    var maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
    function loadPhoto(mesh, idx) {
      loader.load(thumbSrcFor(PHOTOS[idx][0]), function (tex) {
        // cover-crop to the card shape so photos are never stretched
        var a = tex.image.width / tex.image.height;
        if (a > CARD_ASPECT) { tex.repeat.set(CARD_ASPECT / a, 1); tex.offset.set((1 - CARD_ASPECT / a) / 2, 0); }
        else { tex.repeat.set(1, a / CARD_ASPECT); tex.offset.set(0, (1 - a / CARD_ASPECT) / 2); }
        tex.generateMipmaps = false;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
        mesh.material.map = tex;
        mesh.material.needsUpdate = true;
      }, undefined, function () { /* keep the labelled placeholder */ });
    }

    var ring = new THREE.Group();
    ring.position.y = RING_Y;        // lift the ring so the enlarged front card clears the title and controls below
    ring.rotation.x = RING_TILT;     // slight tilt so the far side rises behind the globe
    orbit.add(ring);

    // faint guide circle the cards travel on
    var guide = [];
    for (var gs = 0; gs <= 120; gs++) {
      var ga = gs / 120 * TAU;
      guide.push(new THREE.Vector3(Math.sin(ga) * RING_R, -CARD_H * 0.62, Math.cos(ga) * RING_R));
    }
    ring.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(guide),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.25 })));

    var cardGeo = new THREE.PlaneGeometry(CARD_W, CARD_H);
    var edgeGeo = new THREE.EdgesGeometry(cardGeo);
    var cards = [];
    PHOTOS.forEach(function (p, idx) {
      var mesh = new THREE.Mesh(cardGeo,
        new THREE.MeshBasicMaterial({ map: placeholderTex(p[1]), side: THREE.DoubleSide }));
      var edge = new THREE.LineSegments(edgeGeo,
        new THREE.LineBasicMaterial({ color: 0x7ff3ff, transparent: true, opacity: 0.6 }));
      edge.position.z = 0.01;
      var glow = new THREE.Mesh(cardGeo, new THREE.MeshBasicMaterial({
        color: 0x22d3ee, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      glow.position.z = -0.04;
      glow.scale.setScalar(1.14);
      mesh.add(edge, glow);
      mesh.userData = { idx: idx, s: 1, edge: edge, glow: glow };
      ring.add(mesh);
      cards.push(mesh);
      loadPhoto(mesh, idx);
    });

    var nameEl = document.getElementById('hl-name');
    var capEl = document.getElementById('hl-cap');
    var prevBtn = document.getElementById('hl-prev');
    var nextBtn = document.getElementById('hl-next');

    // Ring state: ang = ring rotation (card i sits at ang + i*STEP, 0 = front)
    var ang = 0, vel = 0, snap = null, idle = 0, needSnap = false, auto = 0;
    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    var overStage = false, dragging = false, dragMoved = false, downX = 0, downY = 0, lastX = 0, lastT = 0;
    var pointerId = null, touchLock = '';
    var pcx = 0, pcy = 0;
    var hoverCube = -1, timeScale = 1, excess = 0;

    function wrap(a) {
      a = a % TAU;
      if (a > Math.PI) a -= TAU;
      if (a < -Math.PI) a += TAU;
      return a;
    }
    function frontIndex() { return ((Math.round(-ang / STEP) % N) + N) % N; }
    function snapBase() { return snap !== null ? snap : Math.round(ang / STEP) * STEP; }
    function stepBy(dir) { snap = snapBase() - dir * STEP; vel = 0; idle = 0; needSnap = false; }
    function goTo(i) {
      var t = -i * STEP;
      t += Math.round((ang - t) / TAU) * TAU;   // shortest way round
      snap = t; vel = 0; idle = 0; needSnap = false;
    }
    function pick(cx, cy) {
      ndc.set(cx / window.innerWidth * 2 - 1, -((cy + excess) / window.innerHeight * 2 - 1));
      ray.setFromCamera(ndc, camera);
      var hits = ray.intersectObjects(cards, false);
      return hits.length ? hits[0].object.userData.idx : -1;
    }
    function setHover(i) {
      if (i === hoverCube) return;
      hoverCube = i;
      stageEl.classList.toggle('hot', i >= 0);
    }

    var hoverPending = false;
    function scheduleHoverPick() {
      if (hoverPending || dragging || !overStage || cur < 0.8) return;
      hoverPending = true;
      requestAnimationFrame(function () {
        hoverPending = false;
        if (overStage && !dragging) setHover(pick(pcx, pcy));
      });
    }

    // Pointer: click a card to bring it round (click the front card to enlarge), horizontal drag to spin
    stageEl.addEventListener('pointermove', function (e) {
      pcx = e.clientX; pcy = e.clientY;
      overStage = true;
      if (touchLock === '' && pointerId === e.pointerId) {
        var dx0 = e.clientX - downX, dy0 = e.clientY - downY;
        if (Math.abs(dy0) > 6 && Math.abs(dy0) >= Math.abs(dx0)) {
          touchLock = 'y';
          pointerId = null;
          return;
        }
        if (Math.abs(dx0) > 6 && Math.abs(dx0) > Math.abs(dy0)) {
          touchLock = 'x';
          dragging = true;
          dragMoved = true;
          vel = 0; snap = null; idle = 0;
          lastX = e.clientX; lastT = performance.now();
          stageEl.classList.add('drag');
          try { stageEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
      }
      if (dragging) {
        var now = performance.now(), dx = e.clientX - lastX;
        if (Math.abs(e.clientX - downX) > 4) dragMoved = true;
        ang += dx * 0.005;
        var dts = Math.max((now - lastT) / 1000, 0.008);
        vel += (dx * 0.005 / dts - vel) * 0.4;
        lastX = e.clientX; lastT = now;
      } else {
        scheduleHoverPick();
      }
    });
    stageEl.addEventListener('pointerleave', function () { overStage = false; setHover(-1); });
    stageEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.hl-arrow')) return;
      dragMoved = false; downX = lastX = e.clientX; downY = e.clientY; lastT = performance.now();
      if (e.pointerType === 'touch') {
        pointerId = e.pointerId;
        touchLock = '';
        return;
      }
      touchLock = 'x';
      dragging = true;
      vel = 0; snap = null; idle = 0;
      stageEl.classList.add('drag');
      stageEl.setPointerCapture(e.pointerId);
    });
    function endDrag() {
      pointerId = null;
      touchLock = '';
      if (!dragging) return;
      dragging = false; needSnap = true; idle = 0;
      vel = Math.max(-4, Math.min(4, vel));
      stageEl.classList.remove('drag');
    }
    stageEl.addEventListener('pointerup', endDrag);
    stageEl.addEventListener('pointercancel', endDrag);
    stageEl.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.hl-arrow')) return;
      if (dragMoved) return;
      var i = pick(e.clientX, e.clientY);
      if (i < 0) return;
      if (i === frontIndex()) openPhoto(i); else goTo(i);
    });
    ['pointerdown', 'pointerup'].forEach(function (ev) {
      prevBtn.addEventListener(ev, function (e) { e.stopPropagation(); });
      nextBtn.addEventListener(ev, function (e) { e.stopPropagation(); });
    });
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); stepBy(-1); });
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); stepBy(1); });
    stageEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') stepBy(-1);
      if (e.key === 'ArrowRight') stepBy(1);
    });

    // Horizontal (side) wheel / trackpad swipe over the highlights stage spins the ring;
    // vertical scrolling always scrolls the page normally without spinning the carousel.
    stageEl.addEventListener('wheel', function (e) {
      if (cur < 0.95 || Math.abs(target - cur) > 0.03) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.deltaX === 0) return;
      e.preventDefault();
      var d = e.deltaX;
      if (e.deltaMode === 1) d *= 33; else if (e.deltaMode === 2) d *= 600;
      snap = null; needSnap = true; idle = 0;
      vel = Math.max(-5, Math.min(5, vel - d * 0.012));
    }, { passive: false });

    function updateOrbit(dt, ease) {
      var ms = reduceMotion ? 0 : 1;

      timeScale += ((hoverCube >= 0 ? 0.15 : 1) - timeScale) * ease;
      var k = dt * timeScale * ms;

      // globe and drifting debris keep their own slow spin
      spin.rotation.y += 0.05 * k;
      globeWire.rotation.y += 0.2 * k;
      globeWire.rotation.x += 0.08 * k;
      globeCore.rotation.y -= 0.3 * k;
      globeEdges.rotation.copy(globeCore.rotation);
      for (var n2 = 0; n2 < debris.length; n2++) {
        var db = debris[n2], u = db.userData;
        u.ph += u.sp * k;
        db.position.set(Math.cos(u.ph) * u.r, Math.sin(u.ph * 0.7) * u.r * 0.5, Math.sin(u.ph) * u.r * 0.6);
        db.rotation.x = u.ph;
        db.rotation.y = u.ph * 1.3;
      }

      // ring motion: drag > inertia > snap to nearest card > gentle auto-spin when left alone
      if (dragging) {
        auto = 0;
      } else if (snap !== null) {
        ang += (snap - ang) * Math.min(1, ease * 1.6);
        if (Math.abs(snap - ang) < 0.0015) { ang = snap; snap = null; idle = 0; }
      } else if (Math.abs(vel) > 0.05) {
        ang += vel * dt;
        vel *= Math.pow(0.04, dt);
        idle = 0; needSnap = true;
      } else {
        vel = 0;
        if (needSnap) { snap = Math.round(ang / STEP) * STEP; needSnap = false; }
        else {
          idle += dt;
          auto += ((idle > 2 && hoverCube < 0 ? AUTO : 0) - auto) * ease;
          ang -= auto * dt * ms;
        }
      }

      var fPop = isMobileRing() ? 2.2 : 1.4;
      var fScale = isMobileRing() ? 2.95 : MAX_CARD_SCALE;
      for (var i = 0; i < cards.length; i++) {
        var m = cards[i], d = m.userData;
        var th = ang + i * STEP, c = Math.cos(th);
        var near = Math.max(0, 1 - Math.abs(wrap(th)) / (STEP * 0.8));    // 1 = front and centre
        var ns = near * near * (3 - 2 * near);                             // smooth 0..1
        m.position.set(Math.sin(th) * (RING_R + fPop * ns), 0, c * (RING_R + fPop * ns));
        m.rotation.y = th;
        var ts = 0.88 + (fScale - 0.88) * ns;                             // centre card is at maximum size
        d.s += (ts - d.s) * ease;
        m.scale.setScalar(d.s);
        var b = 0.28 + 0.72 * Math.pow((c + 1) / 2, 1.6);                  // far side is dimmer
        m.material.color.setScalar(b);
        d.glow.material.opacity += ((isMobileRing() ? 0.9 : 0.75) * ns - d.glow.material.opacity) * ease;
        d.edge.material.opacity = 0.5 + 0.5 * near;
        d.edge.material.color.setHex(near > 0.6 ? 0xcffafe : 0x7ff3ff);
      }
    }

    // Name label and drag/arrow controls sit spaced cleanly below the centered front card at all times
    // Cache stage offset and label height to avoid forced synchronous layout (reflow) every frame
    var tmpV = new THREE.Vector3();
    function isMobileRing() { return (winW || window.innerWidth) <= 768; }
    var stageDocTop = 0, cachedNameH = 22, lastLabelIdx = -1;
    var lastNameTransform = '', lastNameOpacity = '', lastCapTop = '', lastCapOpacity = '';
    function updateLabel(travel) {
      var fPop = isMobileRing() ? 2.2 : 1.4;
      var fScale = isMobileRing() ? 2.95 : MAX_CARD_SCALE;
      var yOrbitMax = RING_Y - (RING_R + fPop) * Math.sin(RING_TILT) - (CARD_H / 2 * fScale) * Math.cos(RING_TILT);
      var zOrbitMax = (RING_R + fPop) * Math.cos(RING_TILT) - (CARD_H / 2 * fScale) * Math.sin(RING_TILT);

      var i = frontIndex();
      var m = cards[i];
      tmpV.set(0, -CARD_H / 2, 0);
      m.localToWorld(tmpV);
      tmpV.project(camera);
      var srTop = stageDocTop - scrollYCached;
      var x = (tmpV.x + 1) / 2 * winW;
      var y = (1 - tmpV.y) / 2 * winH - excess - srTop;

      var s = orbit.scale.y;
      var ndcYMax = (yOrbitMax * s) / ((D - zOrbitMax * s) * Math.tan(60 * Math.PI / 360));
      var yMax = (1 - ndcYMax) / 2 * winH - excess - srTop;
      var baseBottom = Math.max(y, yMax);

      if (i !== lastLabelIdx) {
        lastLabelIdx = i;
        nameEl.textContent = PHOTOS[i][1];
        cachedNameH = nameEl.offsetHeight || 22;
      }
      var nameTop = baseBottom + 10;
      var vis = Math.max(0, Math.min(1, (travel - 0.88) / 0.1));
      var visStr = vis.toFixed(2);
      var tfStr = 'translate(' + x.toFixed(1) + 'px,' + nameTop.toFixed(1) + 'px) translateX(-50%)';
      if (tfStr !== lastNameTransform) {
        lastNameTransform = tfStr;
        nameEl.style.transform = tfStr;
      }
      if (visStr !== lastNameOpacity) {
        lastNameOpacity = visStr;
        nameEl.style.opacity = visStr;
      }

      if (capEl) {
        var capTopStr = (nameTop + cachedNameH + 12).toFixed(1) + 'px';
        if (capTopStr !== lastCapTop) {
          lastCapTop = capTopStr;
          capEl.style.top = capTopStr;
          capEl.style.bottom = 'auto';
        }
        if (visStr !== lastCapOpacity) {
          lastCapOpacity = visStr;
          capEl.style.opacity = visStr;
        }
      }

      // Show "Highlights of 2K26" only after the orbiting pictures have arrived at the centre position
      if (travel >= 0.96) setHlHeadingOpen(true);
      else if (travel < 0.88) setHlHeadingOpen(false);
    }

    /* ---------- layout ----------
       Camera travel (0 to 1) ends when the highlights stage is centred on screen, so the globe
       and its orbiting photos are parked right there. */
    var winW = window.innerWidth, winH = window.innerHeight, scrollYCached = window.scrollY;
    function layout() {
      var w = window.innerWidth, h = window.innerHeight, aspect = w / h;
      winW = w; winH = h;
      var sr = stageEl.getBoundingClientRect();
      stageDocTop = sr.top + window.scrollY;
      var sc = Math.max(1, stageDocTop + sr.height / 2 - h / 2);
      var sW = aspect < 1.05 ? Math.max(0.42, Math.min(0.85, aspect * 0.88)) : 1;
      var sH = Math.max(0.42, Math.min(1, h / 720));
      var s = Math.min(sW, sH);
      if (nameEl) cachedNameH = nameEl.offsetHeight || 22;

      orbit.position.set(0, 0, -TOTAL - D);
      orbit.scale.setScalar(s);
      return sc;
    }

    var docRange = 1, target = 0, cur = 0, mx = 0, my = 0, tmx = 0, tmy = 0, fov = 60, lastDocH = 0;
    function readScroll() {
      scrollYCached = window.scrollY;
      target = Math.min(1, Math.max(0, scrollYCached / docRange));
    }
    function resize() {
      var w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      docRange = layout();
      lastDocH = document.body.scrollHeight;
      readScroll();
    }
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('load', resize);
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        var h = document.body.scrollHeight;
        if (h === lastDocH) return;
        lastDocH = h;
        docRange = layout();
        readScroll();
      }).observe(document.body);
    }
    if (!reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        tmx = e.clientX / winW * 2 - 1;
        tmy = e.clientY / winH * 2 - 1;
      }, { passive: true });
    }
    resize();
    cur = target;

    var clock = new THREE.Clock();
    var sceneRaf = 0, lastExcess = -1, slowFrames = 0, qualityReduced = false;
    function isPortalActive() {
      return document.body.classList.contains('portal-entered') ||
             document.documentElement.classList.contains('portal-entered-fast');
    }
    function startSceneLoop() {
      if (sceneRaf || document.hidden || !isPortalActive()) return;
      clock.getDelta(); // reset delta so resuming after pause doesn't jump
      sceneRaf = requestAnimationFrame(frame);
    }
    function stopSceneLoop() {
      if (sceneRaf) {
        cancelAnimationFrame(sceneRaf);
        sceneRaf = 0;
      }
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopSceneLoop();
      else startSceneLoop();
    });
    if (!isPortalActive()) {
      var portalObs = new MutationObserver(function () {
        if (isPortalActive()) {
          portalObs.disconnect();
          resize();
          startSceneLoop();
        }
      });
      portalObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      portalObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    function frame() {
      sceneRaf = 0;
      if (document.hidden || !isPortalActive()) return;
      sceneRaf = requestAnimationFrame(frame);

      var dt = Math.min(clock.getDelta(), 0.05);
      // Adaptive quality fallback if frame times stay sluggish
      if (!qualityReduced) {
        if (dt > 0.032) {
          slowFrames++;
          if (slowFrames >= 30) {
            qualityReduced = true;
            renderer.setPixelRatio(mobile ? Math.min(dpr, 1.5) : 1);
            pGeo.setDrawRange(0, Math.floor(N * 0.55));
            bgGeo.setDrawRange(0, Math.floor(BG * 0.55));
          }
        } else {
          slowFrames = 0;
        }
      }

      var t = reduceMotion ? 0 : clock.elapsedTime;
      var ease = reduceMotion ? 1 : 1 - Math.pow(0.02, dt);

      cur += (target - cur) * ease;
      mx += (tmx - mx) * ease;
      my += (tmy - my) * ease;

      camera.position.set(mx * 1.4, -my * 0.9, -cur * TOTAL);
      camera.rotation.set(-my * 0.035, -mx * 0.05, 0);

      var targetFov = 60 + Math.min(Math.abs(target - cur) * TOTAL * 1.2, 16);
      fov += (targetFov - fov) * ease;
      if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }

      tunnel.rotation.z = t * 0.04 + cur * 3.0;
      for (var i = 0; i < rings.length; i++) {
        var r = rings[i];
        if (r.userData.hex) r.rotation.z = i * 0.21 + t * 0.15 * r.userData.dir;
      }
      // once the camera has arrived, scroll the whole scene up with the page so the footer sits below it
      excess = Math.max(0, scrollYCached - docRange);
      if (excess !== lastExcess) {
        lastExcess = excess;
        canvas.style.transform = excess > 0 ? 'translate3d(0,' + (-excess).toFixed(1) + 'px,0)' : '';
      }
      bgStars.position.z = camera.position.z;
      bgStars.rotation.y = t * 0.005;

      camera.updateMatrixWorld();
      placeOrbit();
      updateOrbit(dt, ease);
      renderer.render(scene, camera);
      updateLabel(cur);
    }
    if (isPortalActive()) startSceneLoop();
  }
})();
