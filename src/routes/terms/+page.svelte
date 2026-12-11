<script lang="ts">
	import Legal from '#lib/Legal.svelte';
	import { ISSUES } from '#lib/site.ts';
</script>

<Legal title="Terms of Service" path="/terms" description="The terms for downloading and using eye-dm, the download manager for Mac and Windows, its browser extension and this website.">
	<p>
		These terms apply to the eye-dm app, its browser extension and this website. By downloading or using eye-dm, you agree to them. If you don’t agree, please don’t use eye-dm.
	</p>

	<h2>Using eye-dm</h2>
	<p>You may download eye-dm and use it on your own computers. Please don’t sell eye-dm, pass it off as your own, or distribute modified copies of it.</p>

	<h2>What You Download</h2>
	<p>
		You are responsible for what you download with eye-dm. Download only files and videos you own, that are freely licensed, or that you have permission to download, and follow the terms of the websites you use, including YouTube’s. eye-dm is not meant for getting around paywalls, copy protection or access restrictions.
	</p>
	<p>
		Be considerate with servers: downloading over many connections is faster, but some sites limit it. Lower the number of connections or use a speed limit where a site asks you to.
	</p>

	<h2>Updates</h2>
	<p>eye-dm checks for new versions and asks before installing them. Its video downloader updates itself automatically so that video downloads keep working.</p>

	<h2>Third-Party Software</h2>
	<p>
		eye-dm includes open-source components, such as yt-dlp, FFmpeg and QuickJS, that are provided under their own licenses. Those licenses apply to those components.
	</p>

	<h2>No Warranty</h2>
	<p>
		eye-dm is provided “as is”, without warranty of any kind, express or implied, including fitness for a particular purpose. Downloads can fail and files can be incomplete or damaged; keep copies of anything important.
	</p>

	<h2>Limitation of Liability</h2>
	<p>
		To the extent the law allows, the makers of eye-dm are not liable for any indirect, incidental or consequential damages, or for lost data, arising from the use of eye-dm or this website.
	</p>

	<h2>Trademarks</h2>
	<p>
		Apple, Mac and macOS are trademarks of Apple Inc. Windows is a trademark of Microsoft Corporation. YouTube is a trademark of Google LLC. Internet Download Manager is a trademark of Tonec Inc. Other names belong to their owners. eye-dm is not affiliated with or endorsed by these companies.
	</p>

	<h2>Changes</h2>
	<p>These terms may change. The current version is always on this page, with its date at the top.</p>

	<h2>Contact</h2>
	<p>Questions about these terms? <a href={ISSUES}>Open an issue on GitHub</a>.</p>
</Legal>
