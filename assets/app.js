(function () {
  function qs(sel, root = document) { return root.querySelector(sel); }
  function qsa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function toast(message) {
    let t = qs('#toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast hidden';
      document.body.appendChild(t);
    }
    t.textContent = message;
    t.classList.remove('hidden');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => t.classList.add('hidden'), 2200);
  }

  // Basic: "Save" button updates a status region.
  qsa('[data-action="save"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const regionId = btn.getAttribute('data-status-region');
      const region = regionId ? qs(`#${regionId}`) : null;
      if (region) {
        region.textContent = 'Saved';
        region.setAttribute('data-state', 'saved');
      }
      toast('Saved');
    });
  });

  // Dynamic DOM: delayed render elements
  qsa('[data-action="render-late"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const target = targetId ? qs(`#${targetId}`) : null;
      if (!target) return;
      target.classList.add('hidden');
      toast('Loading...');
      window.setTimeout(() => {
        target.classList.remove('hidden');
        toast('Loaded');
      }, 900);
    });
  });

  // Dynamic DOM: class changes every reload (simulate brittle selectors)
  qsa('[data-random-class]').forEach(el => {
    const base = el.getAttribute('data-random-class') || 'x';
    const rand = Math.random().toString(16).slice(2, 8);
    el.classList.add(`${base}-${rand}`);
  });

  // Advanced: dialog open/close
  qsa('[data-action="open-dialog"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-dialog');
      const d = id ? qs(`#${id}`) : null;
      if (!d) return;
      d.classList.remove('hidden');
      d.setAttribute('aria-hidden', 'false');
      const focusTarget = qs('[data-dialog-focus]', d);
      if (focusTarget) focusTarget.focus();
      toast('Dialog opened');
    });
  });

  qsa('[data-action="close-dialog"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rootId = btn.getAttribute('data-dialog-root');
      const d = rootId ? qs(`#${rootId}`) : null;
      if (!d) return;
      d.classList.add('hidden');
      d.setAttribute('aria-hidden', 'true');
      toast('Dialog closed');
    });
  });

  // Advanced: iframe injection
  const iframe = qs('#practice-iframe');
  if (iframe) {
    const html = `
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: system-ui, sans-serif; padding: 12px; }
          button,input { padding: 8px 10px; border-radius: 10px; border: 1px solid #ccc; }
          .panel { border: 1px solid #ddd; border-radius: 12px; padding: 12px; }
          .muted { color: #666; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="panel">
          <div class="muted">Inside iframe</div>
          <label for="email">Email</label>
          <input id="email" type="email" placeholder="name@example.com" />
          <div style="height:10px"></div>

          <!-- Trap: two 'Continue' buttons; only one is enabled -->
          <button aria-label="Continue" disabled>Continue</button>
          <button aria-label="Continue" data-testid="iframe-continue">Continue</button>

          <div id="iframe-status" aria-live="polite" style="margin-top:10px"></div>
        </div>

        <script>
          const btn = document.querySelector('[data-testid="iframe-continue"]');
          btn.addEventListener('click', () => {
            document.getElementById('iframe-status').textContent = 'Iframe continued';
          });
        </script>
      </body>
      </html>
    `;
    iframe.srcdoc = html;
  }

  // Advanced: shadow DOM host
  const host = qs('#shadow-host');
  if (host && !host.shadowRoot) {
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        .box { border: 1px solid rgba(0,0,0,0.18); border-radius: 12px; padding: 12px; }
        button,input { padding: 8px 10px; border-radius: 10px; border: 1px solid #ccc; }
        .muted { color: #666; font-size: 13px; }
      </style>
      <div class="box">
        <div class="muted">Inside shadow root</div>

        <!-- Prefer role/label when possible -->
        <label for="srch">Search</label>
        <input id="srch" placeholder="Search inside shadow" />

        <div style="height:10px"></div>

        <!-- Trap: same visible text as elsewhere on the page -->
        <button data-testid="shadow-save">Save</button>
        <div id="shadow-status" aria-live="polite" style="margin-top:10px"></div>
      </div>
    `;
    root.querySelector('[data-testid="shadow-save"]').addEventListener('click', () => {
      root.getElementById('shadow-status').textContent = 'Shadow saved';
    });
  }
})();