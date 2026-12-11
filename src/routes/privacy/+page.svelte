<script lang="ts">
	import Legal from '#lib/Legal.svelte';
	import { ISSUES } from '#lib/site.ts';
</script>

<Legal title="Privacy Policy" path="/privacy" description="eye-dm has no accounts and no analytics. What the eye-dm app, its browser extension and this website send, to whom, and why.">
	<p>
		eye-dm is a download manager for Mac and Windows. This policy covers the eye-dm app, its browser extension and this website. The short version: <strong>eye-dm has no accounts, no analytics and no tracking, and we never receive your downloads, your browsing or your passwords.</strong>
	</p>

	<h2>The eye-dm App</h2>
	<p>eye-dm runs on your computer and keeps your data there. It connects to:</p>
	<ul>
		<li><strong>The servers you download from.</strong> eye-dm requests the files you ask for, the same way your browser would, including any login or cookies needed for that download.</li>
		<li><strong>GitHub</strong>, to check for new versions of eye-dm (when it starts and every few hours) and of its video downloader, yt-dlp (once a day). These checks send no information about you or your downloads. GitHub sees your IP address, as with any web request; see GitHub’s privacy statement.</li>
	</ul>
	<p>
		Your download list, settings, categories, queues and Site Grabber projects are saved in eye-dm’s folder on your computer. Passwords you give eye-dm (for sites, a proxy or the Site Grabber) are kept in your system’s own secure storage: Keychain on macOS, Credential Manager on Windows.
	</p>
	<p>eye-dm doesn’t collect usage statistics or crash reports.</p>

	<h2>The Browser Extension</h2>
	<p>
		When you start a download in your browser, or click Download Video, the extension passes the link, the page it came from, and the cookies needed for that download to the eye-dm app on the same computer, through the browser’s native messaging. Nothing goes to us or to anyone else. The extension’s settings, such as which file types to take over and which sites to skip, are kept in your browser.
	</p>

	<h2>This Website</h2>
	<p>
		This site sets no cookies and uses no analytics or advertising. To show the right download button, your browser checks your computer type locally; that never leaves your browser. The page also asks GitHub’s public API for the latest eye-dm version, so GitHub sees that request. The site is hosted on GitHub Pages; GitHub logs visitors’ IP addresses to run and secure the service, as described in GitHub’s privacy statement.
	</p>

	<h2>Children</h2>
	<p>eye-dm isn’t directed at children and doesn’t knowingly collect information from anyone.</p>

	<h2>Changes</h2>
	<p>If this policy changes, the new version will be posted here with a new date at the top.</p>

	<h2>Contact</h2>
	<p>Questions about privacy? <a href={ISSUES}>Open an issue on GitHub</a>.</p>
</Legal>
