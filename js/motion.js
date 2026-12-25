// All movement lives here. Without this file, or with "reduce motion" turned on,
// the page shows the same content standing still.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  const on = (name, fn, signal) => document.addEventListener(name, fn, { signal });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const events = new AbortController();
    const total = document.getElementById('total');

    // The first bill prints line by line, like a thermal printer.
    gsap.from('#paper', { yPercent: 100, duration: 1.5, ease: 'steps(16)', delay: 0.25 });
    gsap.from('.body i', { opacity: 0.2, duration: 0.15, repeat: 10, yoyo: true });

    // Tapping an item: it flies to the bill, the paper feeds out, the total counts.
    const count = { v: 0 };
    on('bill', ({ detail: d }) => {
      gsap.fromTo(count, { v: d.from }, {
        v: d.to, duration: 0.45, ease: 'power2.out', overwrite: true,
        onUpdate: () => { total.textContent = rupees(Math.round(count.v / 100) * 100); },
      });
      if (d.grew > 0) gsap.fromTo('#paper', { y: d.grew }, { y: 0, yPercent: 0, duration: 0.4, ease: 'steps(6)', overwrite: true });
      if (d.item < 0) return;
      const from = document.querySelectorAll('#items svg')[d.item].getBoundingClientRect();
      const to = document.querySelector('.body').getBoundingClientRect();
      if (to.top > innerHeight) return;
      const fly = document.querySelectorAll('#items svg')[d.item].cloneNode(true);
      fly.classList.add('fly');
      document.body.append(fly);
      gsap.timeline({ onComplete: () => fly.remove() })
        .set(fly, { x: from.x, y: from.y })
        .to(fly, { x: to.x + to.width / 2 - 23, duration: 0.5, ease: 'power1.in' })
        .to(fly, { y: to.y - 20, duration: 0.5, ease: 'back.in(1.6)' }, '<')
        .to(fly, { scale: 0.3, opacity: 0, duration: 0.15 }, '-=0.12');
    }, events.signal);

    // Offline demo: bills settle into place when they are sent.
    on('net', ({ detail: online }) => {
      if (online) gsap.from('#queue li', { x: 22, opacity: 0.3, duration: 0.35, stagger: 0.09, ease: 'power2.out' });
    }, events.signal);

    return () => { events.abort(); document.querySelectorAll('.fly').forEach(n => n.remove()); };
  });

  // The one pinned section: scrolling follows one sale through the shop.
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)', () => {
    const section = document.getElementById('features');
    const steps = gsap.utils.toArray('.step');
    const show = n => steps.forEach((s, i) => s.classList.toggle('on', i === n));
    section.classList.add('pinned');
    ScrollTrigger.create({
      trigger: section, start: 'top 68px', end: '+=1500', pin: true,
      onUpdate: self => show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
    });
    return () => { section.classList.remove('pinned'); show(0); };
  });

  // Created after the pin so their positions include its extra scroll length.
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.beam', { y: -34 }, {
      y: 62, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true,
      scrollTrigger: { trigger: '#features', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
    });
    const enter = (targets, trigger, vars) => gsap.from(targets, {
      duration: 0.5, ease: 'power2.out', ...vars, scrollTrigger: { trigger, start: 'top 85%', once: true },
    });
    enter('.bento article', '.bento', { y: 28, opacity: 0, stagger: 0.07 });
    enter('.week i', '.week', { scaleY: 0, stagger: 0.06, duration: 0.6 });
    enter('.split span', '.split', { scaleX: 0, transformOrigin: 'left', stagger: 0.15 });
    enter('#gst tbody tr, #gst tfoot tr', '#gst table', { y: 14, opacity: 0, stagger: 0.09 });
    enter('.roles > div', '.roles', { y: 20, opacity: 0, stagger: 0.1 });
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
