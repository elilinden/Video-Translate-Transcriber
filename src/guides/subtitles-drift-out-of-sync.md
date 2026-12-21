---
slug: "subtitles-drift-out-of-sync"
title: "Why do my subtitles start in sync and get worse as the video plays?"
seoTitle: "Why subtitles drift out of sync and how to fix them"
description: "Compare the first, middle and last cues to spot gradual drift, a single edit or a fixed delay. Practice on two sample SRT files."
standfirst: "Use three lines to tell a fixed delay from a cut or gradual drift."
related: ["srt-vs-vtt", "youtube-translated-subtitles-srt", "transcribe-bilingual-video"]
publishedOn: "2026-12-20"
order: 17
group: "Subtitle files and fixes"
downloads: [{"file": "clock-reference.srt", "label": "Bell cues · reference timing"}, {"file": "clock-drift.srt", "label": "Bell cues · growing delay"}]
---

If subtitles match the first line and arrive later and later, a single time shift won’t fix the whole video. Measure the error near the beginning, middle and end. The pattern tells you whether to move the track, adjust its speed or look for a missing scene.

## Three measurements can save an hour of dragging captions

Pick three sharp, unmistakable sounds or short words. For each one, subtract the time you **hear** it from the time the matching caption **appears**. A positive result means the caption is late.

<div class="vt-table-scroll" role="region" aria-label="Three measurements can save an hour of dragging captions" tabindex="0">

| Test point | Sound in video | Subtitle starts | Difference |
| --- | --- | --- | --- |
| Opening | 00:05.000 | 00:05.000 | 0 seconds |
| Middle | 05:05.000 | 05:06.500 | 1.5 seconds late |
| End | 10:05.000 | 10:08.000 | 3 seconds late |

</div>

Moving every caption three seconds earlier fixes the last line and makes the first line three seconds early. The two downloadable SRT files below reproduce this pattern with three practice cues. You can check the arithmetic in a text editor.

## Match the repair to the pattern

**The same error everywhere.** If all three lines are two seconds late, move the whole subtitle track two seconds earlier in a timing editor. Move both the start and end of each cue. Check that the earliest one won’t slip before zero.

**The error grows smoothly.** Compare the video’s running time and playback speed with the cut used to create the subtitles. If both contain the same material at different speeds, try a subtitle editor with two-point synchronization. Match the beginning and end, then verify the middle. For the example above, the 603 seconds between the first and last subtitle starts need to fit 600 seconds of video. Keep the first cue anchored at five seconds.

**Everything jumps after one moment.** Picture an editor removing a four-second pause halfway through. All lines after that cut now arrive four seconds late. Move only the affected section or regenerate captions from the final edit. Check for a cue that straddled the cut.

## When to start from the final video

If the editor trimmed an intro, sped up a demonstration and added a closing shot, the track may have several different problems. Keep the old SRT as a reference for names and wording. Import the finished video into **Video Transcriber: Subtitles**, generate fresh timing and review your corrections against that cut.

Before sending the new version, repeat the same three checks in the player your audience will use.
