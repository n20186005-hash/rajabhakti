const measurementId = 'G-HXM22WWPKP';
const preferenceKey = 'rajabhakti:analytics-consent';

type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  [key: `ga-disable-${string}`]: boolean;
};

const analyticsWindow = window as AnalyticsWindow;
const disableFlag = `ga-disable-${measurementId}` as const;
const controls = document.querySelector<HTMLElement>('[data-analytics-consent]');
let tagStarted = false;

function getPreference(): boolean {
  try {
    return localStorage.getItem(preferenceKey) === 'granted';
  } catch {
    return false;
  }
}

// Google expects each dataLayer command to be an arguments object.
function gtag(..._command: unknown[]) {
  (analyticsWindow.dataLayer ??= []).push(arguments);
}

function clearAnalyticsCookies() {
  const hostname = location.hostname;
  const domains = ['', `; Domain=${hostname}`];
  if (hostname === 'www.rajabhakti.com') domains.push('; Domain=rajabhakti.com');
  for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
    }
  }
}

function applyPreference(granted: boolean) {
  analyticsWindow[disableFlag] = !granted;

  if (granted && !tagStarted) {
    tagStarted = true;
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  } else if (tagStarted) {
    gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
  }

  if (!granted) clearAnalyticsCookies();
  controls?.querySelector('[data-analytics-status]')?.replaceChildren(
    (granted ? controls.dataset.enabled : controls.dataset.disabled) ?? '',
  );
}

function savePreference(granted: boolean) {
  try {
    localStorage.setItem(preferenceKey, granted ? 'granted' : 'denied');
  } catch {
    // A visit with unavailable preference storage stays opted out.
    applyPreference(false);
    return;
  }
  applyPreference(granted);
}

controls?.querySelector('[data-analytics-accept]')?.addEventListener('click', () => savePreference(true));
controls?.querySelector('[data-analytics-reject]')?.addEventListener('click', () => savePreference(false));
window.addEventListener('storage', (event) => {
  if (event.key === preferenceKey || event.key === null) applyPreference(getPreference());
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) applyPreference(getPreference());
});
applyPreference(getPreference());
