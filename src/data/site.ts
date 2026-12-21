export const isGitHubPagesDeployment = process.env.DEPLOY_GITHUB_PAGES === 'true';
export const siteBasePath = isGitHubPagesDeployment ? '/Video-Translate-Transcriber' : '';
const canonicalBaseUrl = isGitHubPagesDeployment
  ? 'https://elilinden.github.io/Video-Translate-Transcriber'
  : 'https://video-translate-transcriber.invalid';

export const publicFactsTodo = {
  productionUrl: 'https://elilinden.github.io/Video-Translate-Transcriber',
  appStoreUrl: 'https://apps.apple.com/us/app/video-transcriber-subtitles/id6790999008',
  supportEmail: 'batchcompressvideos@gmail.com',
  legalEntity: 'Eli Linden',
  privacyEffectiveDate: 'July 14, 2026',
  socialHandle: 'TODO: add a verified social profile if one will be published',
  googleVerification: 'TODO: add the Google Search Console verification token after the domain is live',
  bingVerification: 'TODO: add the Bing Webmaster Tools verification token after the domain is live',
  analyticsDomain: 'TODO: add an analytics domain only after consent and provider details are confirmed',
  indexNowHost: 'TODO: add the deployed host before enabling IndexNow',
} as const;

export const site = {
  name: 'Video Transcriber: Subtitles',
  shortName: 'Video Transcriber: Subtitles',
  description:
    'Turn speech into editable subtitles on iPhone or iPad. Translate the text, then export an SRT file or a captioned video.',
  announcement: 'For iPhone and iPad',
  appPath: 'https://apps.apple.com/app/apple-store/id6790999008?pt=128445076&ct=video_site&mt=8',
  timingAppPath: 'https://apps.apple.com/app/apple-store/id6790999008?pt=128445076&ct=video_srt&mt=8',
  nav: [
    { href: '/how-it-works', label: 'How it works' },
    { href: '/features', label: 'Features' },
    { href: '/guides', label: 'Guides' },
    { href: '/fix-srt-timing', label: 'Free SRT tool' },
    { href: '/pricing', label: 'Pricing' },
  ],
  languages: [
    'Arabic',
    'Chinese (Simplified)',
    'Chinese (Traditional)',
    'Dutch',
    'English',
    'French',
    'German',
    'Hindi',
    'Indonesian',
    'Italian',
    'Japanese',
    'Korean',
    'Polish',
    'Portuguese (Brazil)',
    'Russian',
    'Spanish',
    'Swedish',
    'Thai',
    'Turkish',
    'Ukrainian',
    'Vietnamese',
  ],
  plans: {
    weekly: {
      name: 'Weekly',
      price: '$4.99',
      cadence: 'per week',
      trial: '3-day trial if eligible',
      note: 'Renews weekly until canceled. Cloud Time is a separate balance.',
    },
    lifetime: {
      name: 'Lifetime Access',
      price: '$59.99',
      cadence: 'one time',
      trial: 'No subscription',
      note: 'One-time access. Cloud Time is a separate usage balance.',
    },
  },
  seo: {
    // Reserved .invalid keeps the local build honest until a real domain is supplied.
    canonicalBaseUrl,
    locale: 'en_US',
    socialImagePath: '/social-share.png',
    noindexPaths: [],
    crawlerPolicy: {
      allowOaiSearchBot: true,
      allowChatGptUser: true,
      allowGptBot: false,
    },
    verification: {
      google: '',
      bing: '',
    },
    analytics: {
      enabled: false,
      provider: 'TODO: configure after privacy review',
      domain: '',
    },
    indexNow: {
      enabled: false,
    },
  },
  todo: publicFactsTodo,
} as const;

export const pageMetadata = {
  home: {
    pathname: '/',
    label: 'Home',
    title: 'Translate video and export SRT subtitles | Video Transcriber',
    description:
      'Create subtitles from speech on iPhone or iPad. Review the timing, translate the lines and export a subtitle file or a new video with captions.',
  },
  app: {
    pathname: '/app',
    label: 'View on the App Store',
    title: 'Video Transcriber: Subtitles — Available on the App Store',
    description:
      'Open Video Transcriber: Subtitles to prepare a video for transcription, translation, and subtitles.',
  },
  timing: {
    pathname: '/fix-srt-timing',
    label: 'Free SRT timing tool',
    title: 'Fix SRT subtitle timing online for free | Video Transcriber',
    description: 'Shift an SRT file earlier or later by a fixed delay. Preview the new times and download a corrected copy. Your file stays in your browser.',
  },
  exportGuide: {
    pathname: '/export-srt-iphone',
    label: 'Export SRT on iPhone',
    title: 'How to export an SRT file on iPhone | Video Transcriber',
    description: 'Save subtitles to Files on iPhone or iPad. Check a Spanish SRT example, compare it with a captioned video and learn how to verify the timing.',
  },
  howItWorks: {
    pathname: '/how-it-works',
    label: 'How it works',
    title: 'How to translate video subtitles on iPhone and iPad',
    description:
      'Follow an English-to-Spanish example from video import to an editable SRT file or a new video with subtitles visible during playback.',
  },
  features: {
    pathname: '/features',
    label: 'Features',
    title: 'Subtitle features for iPhone — Video Transcriber: Subtitles',
    description:
      'Review timed transcripts, compare translations and style subtitles on iPhone and iPad. Choose on-device transcription or optional Cloud processing.',
  },
  pricing: {
    pathname: '/pricing',
    label: 'Pricing',
    title: 'Pricing — Video Transcriber: Subtitles',
    description:
      'Eligible new weekly subscribers can start a three-day free trial, or choose one payment for lifetime access.',
  },
  support: {
    pathname: '/support',
    label: 'Support',
    title: 'Support — Video Transcriber: Subtitles',
    description:
      'Practical help for choosing video, improving difficult audio transcription, and restoring purchase access.',
  },
  privacy: {
    pathname: '/privacy',
    label: 'Privacy',
    title: 'Privacy — Video Transcriber: Subtitles',
    description:
      'Read how Video Transcriber: Subtitles handles videos, purchases, support requests, and privacy choices.',
  },
  terms: {
    pathname: '/terms',
    label: 'Terms',
    title: 'Terms — Video Transcriber: Subtitles',
    description:
      'Read the Terms of Use for Video Transcriber: Subtitles, including subscriptions, content, and service limits.',
  },
} as const;

export type PageKey = keyof typeof pageMetadata;

export const pricingFaqs = [
  {
    question: 'How does the free trial work?',
    answer:
      'The weekly option begins with three days free for eligible new subscribers. After that, it renews at the weekly price until canceled in Apple Account settings.',
  },
  {
    question: 'What does lifetime access mean?',
    answer: 'Lifetime Access is a one-time purchase. It does not renew, cancel an existing weekly subscription or provide unlimited Cloud Time.',
  },
  {
    question: 'What is Cloud Time?',
    answer:
      'Cloud Time is a separate balance for cloud transcription with High Accuracy. Check the current balance and offer in the app before starting. Private On-Device transcription uses no Cloud Time.',
  },
  {
    question: 'Where is my video processed?',
    answer:
      'Private On-Device transcribes locally. High Accuracy sends an audio copy for cloud transcription. Translation, editing and final rendering happen on your device.',
  },
  {
    question: 'Can I restore a previous purchase?',
    answer:
      'Yes. Use Restore Purchases with the Apple Account you used to buy eligible access. Check your Cloud Time balance separately in the app.',
  },
] as const;

export const featureCards = [
  {
    eyebrow: 'UNDERSTAND',
    title: 'Start with what was actually said.',
    description:
      'Choose the spoken language, then let the app build a timed transcript you can review before anything is shared.',
    number: '01',
  },
  {
    eyebrow: 'TRANSLATE',
    title: 'Choose the language your audience needs.',
    description:
      'Compare the original transcript with the translated line. Play the clip to check names and timing.',
    number: '02',
  },
  {
    eyebrow: 'EXPORT',
    title: 'Save a video or a subtitle file.',
    description:
      'Style a captioned copy for sharing, or save a timed SRT file to use in a compatible editor.',
    number: '03',
  },
] as const;

export function absoluteUrl(pathname = '/') {
  const normalizedPath =
    pathname === '/' || pathname.includes('.')
      ? pathname
      : pathname.replace(/\/$/, '') + '/';
  const baseUrl = site.seo.canonicalBaseUrl.endsWith('/')
    ? site.seo.canonicalBaseUrl
    : site.seo.canonicalBaseUrl + '/';
  return new URL(normalizedPath.replace(/^\//, ''), baseUrl).toString();
}

export function withBase(pathname = '/') {
  if (!pathname.startsWith('/')) return pathname;
  const path = pathname.endsWith('/') || pathname.includes('.') ? pathname : pathname + '/';
  return siteBasePath + path;
}

export function isNoindexPath(pathname: string) {
  return (site.seo.noindexPaths as readonly string[]).includes(pathname);
}

export function isPlaceholderDomain() {
  return new URL(site.seo.canonicalBaseUrl).hostname.endsWith('.invalid');
}
