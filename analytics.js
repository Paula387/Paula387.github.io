// Optional first-party portfolio measurement. Never send preview traffic.
(() => {
  if (location.origin !== 'https://paula387.github.io' || location.pathname !== '/') return;
  const id = 'G-H65BHPPBCZ';
  const preference = 'portfolio-analytics-v1';
  const query = new URLSearchParams(location.search);
  const via = query.get('via') || query.get('utm_source');
  const sources = ['instagram','tiktok','facebook','linkedin','github','linktree','whatsapp'];
  const options = {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + '/',
    page_referrer: document.referrer ? new URL(document.referrer).origin + '/' : ''
  };
  if (sources.includes(via)) {
    options.campaign_source = via;
    options.campaign_medium = ['github','linktree'].includes(via) ? 'referral' : 'social';
    options.campaign_name = via === 'whatsapp' ? 'share' : 'bio';
    // The Google tag can send its first page_view before per-stream config.
    const campaign = new URL(location.origin);
    campaign.searchParams.set('utm_source', via);
    campaign.searchParams.set('utm_medium', options.campaign_medium);
    campaign.searchParams.set('utm_campaign', options.campaign_name);
    options.page_location = campaign.href;
  }

  let choice, loaded = false;
  try { choice = localStorage.getItem(preference); } catch {}
  const panel = document.createElement('aside');
  panel.className = 'cookie-choice';
  panel.hidden = !!choice;
  panel.setAttribute('aria-labelledby','cookie-message');
  document.body.append(panel);
  function labels() {
    document.getElementById('privacy').hidden = false;
    panel.innerHTML = '<p id="cookie-message">' + t(
      'Can I use Google Analytics cookies to see where visits come from and which projects and links get clicks?',
      'تسمح باستخدام كوكيز Google Analytics عشان أعرف الزيارات جاية منين وإيه المشاريع والروابط اللي عليها تفاعل؟'
    ) + ' <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">' +
      t('Details','التفاصيل') + '</a></p><div><button data-consent="no">' + t('Decline','رفض') +
      '</button><button data-consent="yes">' + t('Allow','موافقة') + '</button></div>';
  }
  labels();
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (loaded || choice !== 'yes') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('set', options);
    gtag('js', new Date());
    gtag('config', id, options);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  start();
  function choose(value) {
    choice = value;
    try { localStorage.setItem(preference, value); } catch {}
    panel.hidden = true;
    window['ga-disable-' + id] = value !== 'yes';
    if (value === 'yes') return start();
    for (const name of ['_ga','_ga_' + id.slice(2)]) {
      for (const domain of ['', '; Domain=' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }
  // Use stable event names in both languages. No contact addresses, messages or link URLs.
  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g,'_').slice(0,28);
  const send = name => gtag('event',name,{send_to:id});
  let current;
  document.addEventListener('click', e => {
    const el = e.target.closest('button,a');
    if (!el) return;
    if (el.matches('.lang')) labels();
    if (el.id === 'privacy') {
      panel.hidden = false;
      panel.querySelector('button').focus({preventScroll:true});
      return;
    }
    if (el.dataset.consent) return choose(el.dataset.consent);
    if (!loaded || choice !== 'yes') return;
    if (el.matches('.card-visit')) {
      const index = el.closest('.card').querySelector('[data-project]').dataset.project;
      send('visit_' + slug(projects[index][0]));
    } else if (el.dataset.project != null) {
      current = slug(projects[el.dataset.project][0]);
      send('project_' + current);
    } else if (el.dataset.reel != null) {
      current = reels[el.dataset.reel][0];
      send('reel_' + current);
    } else if (el.matches('a[download]')) send('cv_download');
    else if (el.hostname === 'wa.me') send('whatsapp_click');
    else if (el.protocol === 'mailto:') send('email_click');
    else if (el.protocol === 'tel:') send('phone_click');
    else if (el.href === linktree) send('linktree_click');
    else if (el.matches('.platform')) send('watch_' + current);
    else if (el.matches('dialog a[target]')) send('visit_' + current);
    else if (el.matches('a[target]')) {
      const platform = Object.keys(socials).find(k => socials[k] === el.href);
      if (platform) send('social_' + slug(platform));
    }
  });
})();
