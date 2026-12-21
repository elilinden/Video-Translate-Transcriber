import { featureCards, pageMetadata, pricingFaqs, site, absoluteUrl } from '../data/site';

export const prerender = true;

export function GET() {
  const languageList = site.languages.map((language) => `- ${language}`).join('\n');
  const featureList = featureCards.map((feature) => `- **${feature.title}** ${feature.description}`).join('\n');
  const faqList = pricingFaqs.map((faq) => `### ${faq.question}\n${faq.answer}`).join('\n\n');

  const body = `# ${site.name}: full public reference\n\n> ${site.description}\n\n## Product summary\n\n${site.name} is an iPhone and iPad app for transcribing spoken video into timed subtitles, translating those subtitles, and adjusting their position, size, color, and background treatment.\n\n## Workflow\n\n1. Choose a video from Photos or Files.\n2. Set the spoken and subtitle languages. Choose Private On-Device or High Accuracy.\n3. Review the transcript and subtitle styling.\n4. Export a captioned video or an SRT file with text and timing.\n\n## Features\n\n${featureList}\n\n## Language choices (availability varies by mode, device and pair)\n\n${languageList}\n\n## Access options\n\n- Weekly: ${site.plans.weekly.trial}, then ${site.plans.weekly.price} ${site.plans.weekly.cadence}.\n- Lifetime: ${site.plans.lifetime.price} ${site.plans.lifetime.cadence}.\n\nCloud Time is a separate usage balance. Check the current offer in the app. Supported language pairs depend on device, OS and available models. Private On-Device transcription is available. High Accuracy sends an audio copy for cloud transcription and uses Cloud Time. Translation and video export remain local.\n\n## Pricing FAQs\n\n${faqList}\n\n## Canonical public page paths\n\n- ${absoluteUrl(pageMetadata.home.pathname)}\n- ${absoluteUrl(pageMetadata.app.pathname)}\n- ${absoluteUrl(pageMetadata.howItWorks.pathname)}\n- ${absoluteUrl(pageMetadata.features.pathname)}\n- ${absoluteUrl(pageMetadata.pricing.pathname)}\n- ${absoluteUrl(pageMetadata.support.pathname)}\n\n## Legal pages\n\nThe Privacy Policy and Terms of Use are published on the site. Developer: Eli Linden. App Store: ${site.todo.appStoreUrl}.\n\nThis is a supplemental machine-readable reference. Use the crawlable pages, metadata, structured data, robots.txt, and XML sitemap as the primary discovery sources.\n`;

  const reference = body + `\n## Subtitle files\n\n- [Fix SRT timing](${absoluteUrl(pageMetadata.timing.pathname)}) shifts all cues by one constant offset in the browser. It cannot correct progressive drift.\n- [Export an SRT on iPhone](${absoluteUrl(pageMetadata.exportGuide.pathname)}) compares soft subtitles with a captioned video.\n\n## Guides\n\n- [Video transcription and subtitle guides](${absoluteUrl('/guides')}) with language examples, editing advice and downloadable subtitle files.\n`;
  return new Response(reference, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
