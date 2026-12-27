# LimeDOM Radio v0.5.3.26

Open **player.html** for the standalone player, or visit [LimeDOM.eu](https://limedom.eu/) to see it inside a site. The standalone player uses only player.html, player.css, player.js and the track. It has no build step, PHP or external dependencies.

## Put your song on repeat

1. Place your song in the server's public music folder. Use a single audio file. The current track is **I am Abundance** by adomm420 (6 min 5 s), served from `music/adomm420-i-am-abundance.flac`.
2. Edit the track settings at the top of player.js. For example, set `src` to `'/music/adomm420-song-name.flac'` and edit the displayed title and artist. The leading slash starts at the website root. For local preview or a site in a subfolder, use `'music/adomm420-song-name.flac'` instead.
3. Serve the file on the same site as the page. Use the correct audio type and enable byte-range requests so listeners can join in the middle. Test the direct audio URL. Every page that loads player.js shares this setting.

Use [FLAC](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs#flac_free_lossless_audio_codec) for lossless compression from a lossless master. MP3 and PCM WAV also work in compatible browsers. Changing a filename extension alone does not convert a recording. A track served this way can be downloaded by visitors.

## Listening

- Play starts at the current point in the repeating track. The starting volume is 10% until the listener changes it. The browser stores the preferred level locally when permitted.
- Pause stops the sound. The timer and progress bar follow the audio, so they stop when playback stops. The radio schedule keeps running in the background. Play rejoins the current point. Each device calculates the position from its clock and the track length, so clock differences can cause drift between listeners.
- The first visit is silent. Play and Pause are saved immediately in this tab, even while the file loads. After a refresh or page change, the player tries to resume if you were listening. If the browser blocks autoplay, click the page background or press Play. With storage disabled, press Play after a reload.
- **For uninterrupted listening**, choose **Open radio in new tab** under the artist. The embedded player stops to avoid an echo. Start the new tab once if prompted. Use that tab for playback controls and leave it open while refreshing the site. Reloading the radio tab itself can still trigger the browser's [autoplay policy](https://developer.chrome.com/blog/autoplay).
- If you see “Cannot load track”, check the URL, server audio type and browser codec support, then press Play to retry.

## Stop timer

The **∞** button beside the track time opens a small stop-timer panel. Use the **+** and **−** buttons under **hours** and **min** to set each part separately, like an alarm clock. Hours run from 00 to 23 and minutes from 00 to 59. The button then shows the time left as `HH:MM:SS`. The **∞** button inside the panel returns to endless play.

The countdown follows playback. Pause holds it where it stands and Play resumes it. At `00:00:00` the music stops, the button returns to infinity and a refresh stays silent. A fresh page always starts with no timer.

## Embed in another static page

Add the stylesheet and script inside the head and the target element in the body. Adjust paths relative to the page.

```html
<link rel="stylesheet" href="player.css?v=0.5.3.26">
<script defer src="player.js?v=0.5.3.26"></script>
```

```html
<div id="radio"></div>
```

On LimeDOM pages without that target, the player is the first card in the LimeDOM layout. It takes one column at every screen size. The standalone player keeps its larger artwork.

## Release packaging

- Never add music/audio files to release archives or ZIPs. Include only code and web assets (js, html, css and related small page assets). The track is hosted separately; keep archives small.

## Quick checks

Start in a fresh browser profile. Confirm silent loading and 10% volume. Press Play, pause for five seconds and press Play again. Check that the timer stays still while paused, playback rejoins the live position, then crosses the end of the track without stopping. Refresh once after adjusting volume alone, once immediately after Play while the track is loading, once during playback, once while muted and again after pressing Pause. Check that the correct state returns. Test keyboard controls and phone-width layouts. Open the radio in its own tab and reload the original page. Confirm the original stays paused and the radio continues.
