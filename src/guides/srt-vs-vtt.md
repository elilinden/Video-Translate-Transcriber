---
slug: "srt-vs-vtt"
title: "SRT or VTT? Which subtitle file does your website need?"
seoTitle: "SRT vs. WebVTT for websites and YouTube"
description: "Compare the same captions in SRT and WebVTT. Download both files, see an HTML track example and check whether the browser loads the captions."
standfirst: "Compare matching files and copy a working HTML track pattern for your site."
related: ["youtube-translated-subtitles-srt", "captions-for-deaf-viewers", "subtitles-missing-after-sharing"]
publishedOn: "2026-12-20"
order: 16
group: "Subtitle files and fixes"
downloads: [{"file": "door-en.srt", "label": "At the door · SubRip"}, {"file": "door-en.vtt", "label": "At the door · WebVTT"}]
---

Use **SRT** when an editor or upload form asks for a SubRip file. YouTube accepts basic SRT. Use **WebVTT** for a standard HTML video player with a `<track>` element. If your site embeds a hosted player, check the host’s upload instructions first. The host may handle the web conversion for you.

## The same moment in both files

Imagine a short film in which a woman is waiting for someone at the door. A sound comes from off screen. Here’s how the opening cue looks in SRT.

```text
1
00:00:00,500 --> 00:00:02,000
[Two knocks at the door]
```

The same cue in a minimal WebVTT file looks like this.

```text
WEBVTT

00:00:00.500 --> 00:00:02.000
[Two knocks at the door]
```

Both start half a second into the film and end at two seconds. Notice the period before the milliseconds in WebVTT, the blank line after the header and the optional cue number, omitted here. Renaming a file from `.srt` to `.vtt` leaves the old syntax inside.

## Going from iPhone to your website

**Video Transcriber: Subtitles** exports SRT. Keep that file as your editable source. If you need WebVTT, convert a copy in a subtitle editor that supports the format or adapt a simple plain-text file using the example above. Change the separators in the timestamps only. A sentence like “No, wait” needs its comma.

For a self-hosted video, put the VTT beside your video and HTML file. Replace the example video filename with your own.

```html
<video controls src="door.mp4">
  <track kind="captions" src="door-en.vtt"
         srclang="en" label="English" default>
</video>
```

Here the track includes meaningful sounds as well as speech. For a translated dialogue track you can use `kind="subtitles"` and set `srclang` to the language viewers will read.

## The file exists but no captions appear

1. Open the VTT address directly. Check that you get the subtitle file instead of a website error page.
2. Check that the server sends UTF-8 text with the media type `text/vtt`. Start with the file on the same origin as the page.
3. Use the player’s captions menu and play through a time that actually contains a cue. Check the browser console for loading errors.

Download the two matching files below to compare a complete three-cue example. The [MDN WebVTT reference](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API/Web_Video_Text_Tracks_Format) and [HTML track guide](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track) cover more complex tracks. For YouTube, check its [accepted subtitle formats](https://support.google.com/youtube/answer/2734698?hl=en).
