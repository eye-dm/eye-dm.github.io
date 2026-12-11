// What the page knows about the visitor's computer and the latest release, shared by every button.
import { detect, type Platform } from './platform';
import { latest, type Release } from './release';

export const visitor = $state<{ platform: Platform | null; sure: boolean; release: Release | null }>({
	platform: null, // null until detected (and during prerendering)
	sure: true,
	release: null
});

/// Detect the computer, and refresh the release links built into the page (they date from the build).
export async function start(built: Release) {
	visitor.release = built;
	const [{ platform, sure }, fresh] = await Promise.all([detect(), latest()]);
	visitor.platform = platform;
	visitor.sure = sure;
	if (fresh.version) visitor.release = fresh;
}
