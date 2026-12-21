import { pageMetadata, site, absoluteUrl } from '../data/site';

export const prerender = true;

export function GET() {
  const body = `# ${site.name}\n\n> ${site.description}\n\n${site.name} is an iPhone and iPad app for transcribing spoken video, translating it, and styling timed subtitles for sharing.\n\n## Public pages\n\n- [View on the App Store](${site.todo.appStoreUrl}): Download the native app for iPhone and iPad.\n- [How it works](${absoluteUrl(pageMetadata.howItWorks.pathname)}): An English-to-Spanish example with SRT and video export.\n- [Features](${absoluteUrl(pageMetadata.features.pathname)}): Timed transcript, translation, and subtitle-style capabilities described on the site.\n- [Pricing](${absoluteUrl(pageMetadata.pricing.pathname)}): The visible weekly trial and lifetime access options, plus purchase FAQs.\n- [Support](${absoluteUrl(pageMetadata.support.pathname)}): Practical workflow and purchase-restoration guidance.\n\n## Important limits\n\n- Developer: Eli Linden. Support: batchcompressvideos@gmail.com.\n- Private On-Device transcribes locally. High Accuracy uploads an audio copy for cloud transcription. Translation and video rendering remain local. Cloud Time is a separate balance. Check the current in-app offer.\n- This reference supplements the crawlable website, metadata, structured data, robots.txt, and sitemap; it does not replace them.\n`;

  const reference = body + `\n## Subtitle files\n\n- [Fix SRT timing](${absoluteUrl(pageMetadata.timing.pathname)}) shifts all cues by one constant offset in the browser. It cannot correct progressive drift.\n- [Export an SRT on iPhone](${absoluteUrl(pageMetadata.exportGuide.pathname)}) compares soft subtitles with a captioned video.\n\n## Guides\n\n- [Video transcription and subtitle guides](${absoluteUrl('/guides')}) with language examples, editing advice and downloadable subtitle files.\n`;
  return new Response(reference, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
