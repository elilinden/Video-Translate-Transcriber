---
slug: "transcribe-bilingual-video"
title: "How to transcribe a video that switches between two languages"
seoTitle: "Transcribe a bilingual video with two spoken languages"
description: "Handle Spanglish, alternating interviews and clips that switch languages mid-sentence. Decide when to split the video and how to keep the timing intact."
standfirst: "Handle a Spanish question, an English answer and a switch halfway through a sentence."
related: ["best-multilingual-video-transcription-app", "video-transcription-languages", "subtitles-drift-out-of-sync"]
publishedOn: "2026-12-20"
order: 9
group: "Translation examples"
downloads: [{"file": "bilingual-log.csv", "label": "Bilingual timing log"}]
---

If one video contains two spoken languages, first check **how often the speakers switch**. A five-minute introduction in Spanish followed by a full talk in English is easy to divide. A sentence that changes language every few words needs a different approach.

Choosing Spanish audio and English subtitles asks an app to translate Spanish. It doesn’t tell the app to recognize both languages throughout the recording.

## Pick a method by listening to one minute

<div class="vt-table-scroll" role="region" aria-label="Pick a method by listening to one minute" tabindex="0">

| What you hear | How to handle it |
| --- | --- |
| Long sections in different languages | Transcribe each section in its own language. Record the original start time of each section. |
| An interviewer and guest alternating languages every few seconds | Test a tool with two spoken-language inputs. Check each speaker’s first answer. |
| A few English terms in an otherwise Spanish clip | Start with Spanish, then correct the English terms against the recording. |
| Frequent switches inside sentences | Work from a bilingual draft and have someone who understands both languages check the switches. |

</div>

For long sections, **Video Transcriber: Subtitles** can work with each saved clip separately. For constant switching, [Notta’s web guide](https://support.notta.ai/hc/en-us/articles/23437010425755-Bilingual-transcription-translation-Web) documents a two-language transcription option for uploaded files. Check its upload and translation limits first, especially if the audio needs to stay on your device.

## Decide what the listener should read

Take a line you might hear in a kitchen.

> <span lang="es">Poné el horno a</span> three fifty, <span lang="es">que ya vienen.</span>

For a transcript that preserves the speaker’s voice, keep the language switch. For English subtitles, “Set the oven to 350. They’re almost here” gets the instruction across. If the speaker never says a unit and the dial isn’t visible, ask before adding one.

Write down the choice before you edit 40 more lines. A viewer trying to follow a recipe and a student studying how people switch languages need different files.

## Splitting a video changes the clock

In Photos, trim a section and use **Save Video as New Clip** to keep the original, as described in [Apple’s trimming guide](https://support.apple.com/en-us/104968). Write down where the new section started in the full video.

Suppose the second clip starts at **02:10** in the original. Its first subtitle begins at **00:03** and ends at **00:06**. In a single SRT for the full video, that block belongs at **02:13 to 02:16**.

When combining tracks in a separate subtitle editor, add the section’s starting offset to both times, check the join and renumber the cues. If you’re sharing two separate captioned clips, keep each one’s local times. The example log below shows both clocks.
