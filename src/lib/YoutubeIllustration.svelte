<!-- Original flat illustration: someone at a laptop saves an online video with eye-dm. Deliberately
     generic (no real site's interface), so it shows the idea without reproducing anyone's screen. -->
<svg class="illo" viewBox="0 0 600 480" role="img" aria-labelledby="illo-title">
	<title id="illo-title">A person at a laptop clicks Download Video on an online video; eye-dm saves it as an MP4 file.</title>
	<defs>
		<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc8ff" /><stop offset="1" stop-color="#dcebff" /></linearGradient>
		<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#0f2370" flood-opacity="0.18" /></filter>
	</defs>

	<!-- backdrop -->
	<circle cx="320" cy="250" r="210" fill="#eef4ff" />
	<circle cx="96" cy="120" r="10" fill="#ffd166" />
	<circle cx="560" cy="420" r="7" fill="#f0524f" opacity="0.7" />
	<path d="M70 300l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#3b8cff" opacity="0.6" />
	<path d="M120 470c-30-40-28-96 8-126 10 44 6 90-8 126z" fill="#1f56d8" opacity="0.85" />
	<path d="M128 470c6-52 36-88 82-96-16 42-44 76-82 96z" fill="#f0524f" opacity="0.8" />
	<path d="M116 470c-34-22-56-58-56-100 34 20 54 56 56 100z" fill="#3b8cff" opacity="0.7" />

	<!-- the video page, floating -->
	<g filter="url(#lift)">
		<rect x="262" y="14" width="320" height="196" rx="14" fill="#fff" />
		<circle cx="282" cy="32" r="4.5" fill="#ff5f57" /><circle cx="296" cy="32" r="4.5" fill="#febc2e" /><circle cx="310" cy="32" r="4.5" fill="#28c840" />
		<rect x="328" y="25" width="200" height="14" rx="7" fill="#eef2f7" />
		<clipPath id="screen"><rect x="276" y="50" width="292" height="146" rx="8" /></clipPath>
		<g clip-path="url(#screen)">
			<rect x="276" y="50" width="292" height="146" fill="url(#sky)" />
			<circle cx="510" cy="86" r="16" fill="#ffd166" />
			<path d="M276 170c40-34 82-44 120-26s70 12 100-10 50-20 72-6v68H276z" fill="#4f9d69" />
			<path d="M276 186c52-24 110-28 160-12s92 6 132-8v30H276z" fill="#2e7d55" />
			<rect x="276" y="190" width="292" height="6" fill="rgb(0 0 0 / 0.25)" />
			<rect x="276" y="190" width="120" height="6" fill="#f0524f" />
		</g>
		<circle cx="422" cy="122" r="24" fill="rgb(255 255 255 / 0.92)" />
		<path d="M415 110v24l20-12z" fill="#1f56d8" />
	</g>

	<!-- eye-dm's Download Video button and its quality menu -->
	<g filter="url(#lift)">
		<rect x="440" y="60" width="132" height="26" rx="13" fill="#1f56d8" />
		<path d="M455 66v11m-4.5-4.5 4.5 4.5 4.5-4.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
		<text x="466" y="77.5" font-size="11" font-weight="700" fill="#fff" font-family="inherit">Download Video</text>
		<rect x="452" y="92" width="112" height="72" rx="10" fill="#fff" />
		<rect x="458" y="98" width="100" height="20" rx="6" fill="#eaf2ff" />
		<text x="466" y="112" font-size="10.5" font-weight="700" fill="#0f172a" font-family="inherit">2160p · 4K</text>
		<path d="M540 107l4 4 7-8" stroke="#1f56d8" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
		<text x="466" y="134" font-size="10.5" fill="#475569" font-family="inherit">1080p</text>
		<text x="466" y="154" font-size="10.5" fill="#475569" font-family="inherit">Audio only</text>
	</g>

	<!-- path from the page to the saved file -->
	<path d="M572 170c26 40 22 72-10 96" fill="none" stroke="#f0524f" stroke-width="2.5" stroke-dasharray="6 7" stroke-linecap="round" />
	<path d="M560 258l2 10 10-2" fill="none" stroke="#f0524f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />

	<!-- the saved file -->
	<g filter="url(#lift)">
		<rect x="436" y="274" width="150" height="58" rx="12" fill="#fff" />
		<path d="M452 284h18l8 8v30h-26z" fill="#f6f8fc" stroke="#b5b5ba" stroke-width="1.5" stroke-linejoin="round" />
		<text x="465" y="314" font-size="7" font-weight="800" fill="#1f56d8" text-anchor="middle" font-family="inherit">MP4</text>
		<text x="488" y="299" font-size="11.5" font-weight="700" fill="#0f172a" font-family="inherit">video.mp4</text>
		<text x="488" y="316" font-size="10.5" fill="#475569" font-family="inherit">1.3 GB · Saved</text>
		<circle cx="572" cy="276" r="11" fill="#28a745" />
		<path d="M566.5 276.5l3.5 3.5 6.5-7" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
	</g>

	<!-- desk with a laptop seen from the side -->
	<rect x="150" y="360" width="380" height="12" rx="4" fill="#1e293b" />
	<rect x="176" y="372" width="10" height="96" fill="#334155" />
	<rect x="494" y="372" width="10" height="96" fill="#334155" />
	<rect x="326" y="352" width="104" height="8" rx="3" fill="#94a3b8" />
	<path d="M424 358l10-2-20-92-10 2z" fill="#cbd5e1" />
	<circle cx="417" cy="306" r="5" fill="#fff" opacity="0.8" />
	<!-- a mug -->
	<rect x="456" y="332" width="22" height="28" rx="4" fill="#ffd166" />
	<path d="M478 338c10 0 10 14 0 14" fill="none" stroke="#ffd166" stroke-width="4" />

	<!-- the person, in profile, typing -->
	<rect x="200" y="378" width="76" height="10" rx="5" fill="#334155" />
	<rect x="234" y="388" width="8" height="80" fill="#475569" />
	<path d="M244 374h58v76h22" fill="none" stroke="#1e293b" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
	<path d="M216 382c-8-56 2-100 34-122h30c20 30 18 80 4 122z" fill="#f0524f" />
	<rect x="262" y="246" width="13" height="18" rx="5" fill="#e9b48f" />
	<circle cx="270" cy="228" r="26" fill="#e9b48f" />
	<path d="M244 230c-6-28 20-44 46-30 8 5 8 13 4 16-12-6-30-4-34 10-3 12-9 16-16 4z" fill="#2b2140" />
	<path d="M262 276c14 30 34 56 76 76" fill="none" stroke="#d63f3c" stroke-width="18" stroke-linecap="round" />
	<circle cx="342" cy="352" r="7.5" fill="#e9b48f" />
</svg>

<style>
	.illo { width: 100%; height: auto; max-width: 560px; margin-inline: auto; display: block; }
</style>
