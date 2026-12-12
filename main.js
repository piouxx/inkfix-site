(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero headline: words ink from faint to white, staggered, starting immediately.
  var h1 = document.getElementById('h1');
  if (h1) {
    h1.innerHTML = h1.textContent.split(' ').map(function (w, i) {
      return '<span class="w" style="animation-delay:' + (i * 75) + 'ms">' + w + '</span>';
    }).join(' ');
  }

  // Trust row.
  var tick = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var trust = document.getElementById('trust');
  if (trust) {
    trust.innerHTML = ['Made for Shopify', 'No app, no script on your store',
      'Nothing goes live until you publish', 'One payment, no subscription']
      .map(function (t) { return '<span>' + tick + t + '</span>'; }).join('');
  }

  // Build the before/after demo store inside the hero frame.
  var stage = document.getElementById('stage');
  if (stage) {
    function pot(w, h) { return '<div class="pot" style="width:' + w + 'px;height:' + h + 'px"></div>'; }
    function store(cls) {
      var cards = [['Speckled mug', '$34.00', 1], ['Serving bowl', '$48.00', 0], ['Bud vase', '$26.00', 0]]
        .map(function (c, i) {
          var name = c[0], price = c[1], sale = c[2];
          return '<div class="s-card">'
            + '<div class="img">'
            + (sale ? '<span class="sale fx" data-l="Sale badge">Sale</span>' : '')
            + '<div class="pot"></div>'
            + '</div>'
            + '<div>' + name + '</div>'
            + '<div class="price fx"' + (i === 1 ? ' data-l="Price"' : '') + '>' + price + '</div>'
            + '<div class="add fx"' + (i === 2 ? ' data-l="Button"' : '') + '>Add to cart</div>'
            + '</div>';
        }).join('');
      return '<div class="store ' + cls + '" aria-hidden="true">'
        + '<div class="s-bar fx" data-l="Banner">Free shipping on orders over $50</div>'
        + '<div class="s-top"><b>Fern &amp; Kiln</b><div class="m fx" data-l="Menu"><span>Shop</span><span>Mugs</span><span>About</span><span>Cart (0)</span></div></div>'
        + '<div class="s-hero"><div><div class="s-hero-h">Small-batch ceramics</div><p class="fx" data-l="Subtitle">Fired in our studio, shipped in recycled boxes</p><span class="s-btn fx" data-l="Button">Shop the new kiln</span></div><div class="pots">' + pot(54, 70) + pot(74, 96) + pot(46, 58) + '</div></div>'
        + '<div class="s-grid">' + cards + '</div>'
        + '</div>';
    }
    stage.innerHTML = '<div class="stores" role="img" aria-label="An example Shopify pottery store, before and after Inkfix. Before: the top banner, menu, prices, sale badge and buttons are in pale colours that are hard to read. After: the same text and buttons are dark enough to read; layout, photos and headline stay the same.">'
      + store('before') + store('after')
      + '<span class="lbl l" aria-hidden="true">Before</span><span class="lbl r" aria-hidden="true">After Inkfix</span>'
      + '</div>'
      + '<input type="range" min="0" max="100" value="50" id="cmp" aria-label="Compare the example store before and after Inkfix"><div class="handle" aria-hidden="true"></div>';

    var cmp = document.getElementById('cmp');
    var tg = document.getElementById('tg');
    function setPos(v, anim) {
      stage.classList.toggle('anim', !!anim && !reduce);
      stage.style.setProperty('--pos', v + '%');
      cmp.value = v;
    }
    cmp.addEventListener('input', function () {
      stage.classList.remove('hint');
      if (tg && tg.getAttribute('aria-pressed') === 'true') {
        tg.setAttribute('aria-pressed', 'false');
        stage.classList.remove('marks');
      }
      setPos(cmp.value, false);
    });
    if (tg) {
      tg.addEventListener('click', function () {
        var on = tg.getAttribute('aria-pressed') !== 'true';
        tg.setAttribute('aria-pressed', on);
        stage.classList.remove('hint');
        stage.classList.toggle('marks', on);
        setPos(on ? 0 : 50, true);
      });
    }
  }

  // Steps.
  var stepsEl = document.getElementById('steps');
  if (stepsEl) {
    var steps = [
      ['Free preview', 'Send your store’s address. I check five key pages, including your home page, a collection and a product, and email you the results and the price.'],
      ['You pick your colours', 'A short sheet shows your accent colours as swatches. For each, choose "keep exactly" or "a slightly deeper shade is fine".'],
      ['Fixes go on a copy', 'With collaborator access (theme permissions only), I add the fixes to a duplicate, unpublished copy of your theme and test it there.'],
      ['You publish, I re-check', 'You publish when you’re happy. I test your live store again afterwards, then my access is removed.']
    ];
    stepsEl.innerHTML = steps.map(function (s, i) {
      return '<div class="step box"><div class="n">' + (i + 1) + '</div><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div>';
    }).join('');
  }

  // FAQ: answers from live-index with the theme-permissions-only addition.
  var qsEl = document.getElementById('qs');
  if (qsEl) {
    var qs = [
      ['Will my brand colours change?', 'Only if you say a slightly deeper shade is fine. If you don’t answer, they stay exactly as they are.'],
      ['Do you install an app or a script?', 'No. The fixes are plain CSS and link labels inside your own theme, so nothing slows your store down, and nothing breaks if you stop working with Inkfix.'],
      ['What if I don’t like the result?', 'Nothing goes live until you publish the theme copy yourself. If you don’t like it, delete the copy and your store stays as it was.'],
      ['What access do you need?', 'None for the free preview. To install, Shopify collaborator access with theme permissions only, which you can remove at any time. I only work on the unpublished copy of your theme.'],
      ['I run an agency with several Shopify clients.', 'Email me. I’d like to work with agencies, and you already have your clients’ trust and theme access.']
    ];
    qsEl.innerHTML = qs.map(function (q, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>';
    }).join('');
  }

  // Result bars. Numbers stay final in the HTML; count-up and fills only start
  // when the box is in view.
  var bars = document.getElementById('bars');
  if (bars) {
    var nodes = bars.querySelectorAll('b[data-n]');
    function runBars() {
      bars.querySelectorAll('.fill').forEach(function (f) { f.style.width = f.dataset.w + '%'; });
      if (reduce) return;
      nodes.forEach(function (b) { b.textContent = '0'; });
      nodes.forEach(function (b) {
        var n = +b.dataset.n, t0 = performance.now();
        function step(t) {
          var k = Math.min(1, (t - t0) / 1300);
          b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
    if (reduce || !('IntersectionObserver' in window)) {
      runBars();
    } else {
      var barIO = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { runBars(); barIO.disconnect(); }
      }, { threshold: 0.35 });
      barIO.observe(bars);
    }
  }

  // Scroll reveals: fade+rise on first-in-viewport. Kept only on the slider
  // frame, the bars box and the email card.
  // Card groups rise in one after another (80 ms apart) as they scroll into view.
  document.querySelectorAll('.fixes > .fix, .cols > .col, .steps > .step, .tiers > .tier').forEach(function (el) {
    el.classList.add('rv');
    el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentElement.children, el) * 80) + 'ms';
  });
  var revItems = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    revItems.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revItems.forEach(function (el) { revIO.observe(el); });
  }

  // Forms: send the request to Formspree; if that fails, fall back to the visitor's email app.
  var ENDPOINT = 'https://formspree.io/f/mpprpvkg';
  document.querySelectorAll('[data-ask]').forEach(function (form) {
    var msg = document.createElement('p');
    msg.className = 'small formmsg';
    msg.setAttribute('role', 'status');
    msg.setAttribute('aria-live', 'polite');
    form.insertAdjacentElement('afterend', msg);
    var btn = form.querySelector('button');
    var label = btn.textContent;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var storeIn = form.querySelector('input[name=store]');
      var mailIn = form.querySelector('input[name=email]');
      var store = storeIn.value.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
      var email = mailIn.value.trim();
      if (!store) { msg.textContent = 'Type your store address first.'; storeIn.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Add your email so I can send you the preview.'; mailIn.focus(); return; }
      var subject = 'Free preview for ' + store;
      var mailto = function () {
        var body = 'Hi Pious,\n\nPlease send me a free Inkfix preview for: ' + store + '\n\nThanks';
        window.location.href = 'mailto:pious@inkfix.app?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      };
      btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ store: store, email: email, _subject: subject, _gotcha: form.querySelector('.hp').value })
      }).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        form.reset();
        msg.textContent = 'Thanks! Your request for ' + store + ' reached me. I’ll email your free preview to ' + email + '.';
      }).catch(function () {
        msg.textContent = 'That didn’t send, so I’m opening your email app instead. You can also write to pious@inkfix.app.';
        mailto();
      }).then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
