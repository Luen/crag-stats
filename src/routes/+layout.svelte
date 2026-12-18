<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '../app.css';
	import { onMount, tick } from 'svelte';
	import { afterNavigate, goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { formatNumber } from '#lib/dates';
	import { startOfflineRefresh } from '#lib/offlineClient';
	import NavIcon, { type NavIconName } from '#lib/components/NavIcon.svelte';
	import {
		ENABLED_LOCALES,
		initI18n,
		LOCALE_METADATA,
		matchSupportedLocale,
		type SupportedLocale
	} from '#lib/i18n';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const i18n = initI18n(() => data.locale);
	const t = i18n.t;

	const queryLocale = $derived(
		matchSupportedLocale(page.url.searchParams.get('locale'), ENABLED_LOCALES)
	);
	let lastDataLocale: string | undefined;
	let lastQueryLocale: string | null | undefined;
	$effect(() => {
		if (data.locale !== lastDataLocale || queryLocale !== lastQueryLocale) {
			lastDataLocale = data.locale;
			lastQueryLocale = queryLocale;
			i18n.syncLocale(queryLocale ?? data.locale, { persistCookie: queryLocale != null });
		}
	});

	const currentLocale = $derived(i18n.locale);
	const currentLocaleName = $derived(LOCALE_METADATA[currentLocale].nativeName);

	/**
	 * The header language control is a menu rather than a cycling button: with more than a couple
	 * of locales, cycling makes the last one several clicks away and hides the rest (#494).
	 */
	let localeMenuOpen = $state(false);
	let localeWrap: HTMLDivElement | undefined;
	let localeTrigger: HTMLButtonElement | undefined;
	const localeItems: (HTMLButtonElement | undefined)[] = [];
	let localeFocusIndex = $state(0);

	async function openLocaleMenu() {
		localeMenuOpen = true;
		localeFocusIndex = Math.max(
			(ENABLED_LOCALES as readonly SupportedLocale[]).indexOf(currentLocale),
			0
		);
		await tick();
		localeItems[localeFocusIndex]?.focus();
	}

	function closeLocaleMenu(restoreFocus = true) {
		if (!localeMenuOpen) return;
		localeMenuOpen = false;
		if (restoreFocus) localeTrigger?.focus();
	}

	function focusLocaleItem(index: number) {
		const count = ENABLED_LOCALES.length;
		localeFocusIndex = ((index % count) + count) % count;
		localeItems[localeFocusIndex]?.focus();
	}

	function onLocaleTriggerKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			if (localeMenuOpen) focusLocaleItem(localeFocusIndex + (event.key === 'ArrowDown' ? 1 : -1));
			else void openLocaleMenu();
		} else if (event.key === 'Escape' && localeMenuOpen) {
			event.preventDefault();
			closeLocaleMenu();
		}
	}

	function onLocaleMenuKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowDown') {
			event.preventDefault();
			focusLocaleItem(localeFocusIndex + 1);
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			focusLocaleItem(localeFocusIndex - 1);
		} else if (event.key === 'Home') {
			event.preventDefault();
			focusLocaleItem(0);
		} else if (event.key === 'End') {
			event.preventDefault();
			focusLocaleItem(ENABLED_LOCALES.length - 1);
		} else if (event.key === 'Escape') {
			event.preventDefault();
			closeLocaleMenu();
		} else if (event.key === 'Tab') {
			// Tab is navigation, not selection: close without stealing focus back.
			closeLocaleMenu(false);
		}
	}

	function onWindowPointerDown(event: PointerEvent) {
		if (!localeMenuOpen) return;
		const target = event.target;
		if (target instanceof Node && localeWrap?.contains(target)) return;
		closeLocaleMenu(false);
	}

	async function chooseLocale(next: SupportedLocale) {
		localeMenuOpen = false;
		if (next === currentLocale) {
			localeTrigger?.focus();
			return;
		}
		await refreshLocale(next);
		localeTrigger?.focus();
	}

	/**
	 * Persist the choice in `cs_locale`, translate client-rendered copy immediately, then re-run
	 * the loaders so server-rendered copy (titles, story, docs) follows the same language.
	 *
	 * The `?locale=` URL override is a one-off: the layout remembers it in the cookie, and it wins
	 * every resolution while it stays in the address bar. After an explicit switch the cookie owns
	 * the choice, so drop the query parameter before reloading — otherwise the next load would
	 * resolve back to the old URL locale and revert this switch (with the cookie rewritten too).
	 */
	async function refreshLocale(next: SupportedLocale) {
		i18n.setLocale(next);
		lastDataLocale = next;
		lastQueryLocale = null;
		const url = new URL(page.url.href);
		url.searchParams.delete('locale');
		try {
			if (url.href === page.url.href) await invalidateAll();
			else await goto(url, { replaceState: true, invalidateAll: true });
		} catch {
			// Offline: client-rendered copy already switched; the rest catches up on reconnect.
		}
	}

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.lang = currentLocale;
		}
	});

	type NavLink = { href: string; label: string; icon: NavIconName; count?: number };

	/** Dreeve-style groups, separated by dividers in the sidebar. */
	const groups = $derived(
		[
			[{ href: '/', label: t('nav.dashboard'), icon: 'dashboard' }],
			[
				{
					href: '/logbook',
					label: t('nav.logbook'),
					icon: 'logbook',
					count: data.navCounts?.ascents
				},
				{
					href: '/projects',
					label: t('nav.projects'),
					icon: 'projects',
					count: data.navCounts?.projects
				},
				{ href: '/map', label: t('nav.map'), icon: 'map' },
				{ href: '/partners', label: t('nav.partners'), icon: 'partners' }
			],
			[
				{ href: '/goals', label: t('nav.goals'), icon: 'goals' },
				{ href: '/activity', label: t('nav.activity'), icon: 'activity' },
				{ href: '/badges', label: t('nav.badges'), icon: 'badges' },
				{ href: '/eddington', label: t('nav.eddington'), icon: 'eddington' },
				{ href: '/training-load', label: t('nav.trainingLoad'), icon: 'training' },
				{ href: '/weather', label: t('nav.weather'), icon: 'sun' },
				{ href: '/milestones', label: t('nav.milestones'), icon: 'milestones' },
				{ href: '/rewind', label: t('nav.rewind'), icon: 'rewind' },
				{ href: '/share', label: t('nav.share'), icon: 'share' }
			],
			[{ href: '/docs', label: t('nav.docs'), icon: 'docs' }]
		].filter((g) => g.length > 0) as NavLink[][]
	);

	/** Exact match, or a section prefix (e.g. /docs/cpr → Docs). */
	const isActive = (href: string) =>
		page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(`${href}/`));

	const current = $derived(
		groups.flat().find((l) => isActive(l.href)) ??
			(isActive('/settings')
				? { label: t('nav.settings') }
				: page.url.pathname === '/login'
					? { label: t('nav.signIn') }
					: null)
	);

	// Sidebar: "mini" (icon rail) on desktop, off-canvas drawer on mobile.
	// Initial state comes from html[data-sidebar], set pre-paint in app.html.
	let mini = $state(false);
	let drawerOpen = $state(false);
	let isMobile = $state(false);

	// Theme: follow the OS ("system") unless the user picked light/dark (#43).
	type Theme = 'system' | 'light' | 'dark';
	const THEME_ORDER: Theme[] = ['system', 'light', 'dark'];
	const THEME_ICON: Record<Theme, NavIconName> = { system: 'monitor', light: 'sun', dark: 'moon' };
	const THEME_LABEL_KEY = {
		system: 'theme.system',
		light: 'theme.light',
		dark: 'theme.dark'
	} as const;
	let theme = $state<Theme>('system');
	const nextTheme = $derived(THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length]);
	const themeLabel = $derived(t(THEME_LABEL_KEY[theme]));
	const nextThemeLabel = $derived(t(THEME_LABEL_KEY[nextTheme]));

	let toggleBtn: HTMLButtonElement | undefined = $state();
	let sideEl: HTMLElement | undefined = $state();

	onMount(startOfflineRefresh);

	onMount(() => {
		const root = document.documentElement;
		mini = root.dataset.sidebar === 'mini';
		const t = root.dataset.theme;
		theme = t === 'light' || t === 'dark' ? t : 'system';
		if (page.url.pathname === '/offline') {
			const cookiePart = document.cookie
				.split('; ')
				.find((c) => c.startsWith('cs_locale='))
				?.slice('cs_locale='.length);
			const saved = matchSupportedLocale(cookiePart, ENABLED_LOCALES);
			if (saved) i18n.syncLocale(saved);
		}

		const mq = matchMedia('(max-width: 860px)');
		isMobile = mq.matches;
		const onChange = (e: MediaQueryListEvent) => {
			isMobile = e.matches;
			if (!e.matches) drawerOpen = false;
		};
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	afterNavigate(() => {
		drawerOpen = false;
		localeMenuOpen = false;
	});

	function save(key: string, value: string | null) {
		try {
			if (value == null) localStorage.removeItem(key);
			else localStorage.setItem(key, value);
		} catch {
			// Storage blocked (private mode) — state still applies for this page view.
		}
	}

	async function openDrawer() {
		drawerOpen = true;
		await tick();
		sideEl?.querySelector<HTMLElement>('a[href]')?.focus();
	}

	function closeDrawer() {
		if (!drawerOpen) return;
		const hadFocus = sideEl?.contains(document.activeElement) ?? false;
		drawerOpen = false;
		if (hadFocus) toggleBtn?.focus();
	}

	/** Keep Tab inside the open mobile drawer. */
	function trapFocus(e: KeyboardEvent) {
		if (!drawerOpen || e.key !== 'Tab' || !sideEl) return;
		const items = [...sideEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
		if (items.length === 0) return;
		const first = items[0];
		const last = items[items.length - 1];
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}

	function toggleSidebar() {
		if (isMobile) {
			if (drawerOpen) closeDrawer();
			else void openDrawer();
			return;
		}
		mini = !mini;
		if (mini) document.documentElement.dataset.sidebar = 'mini';
		else delete document.documentElement.dataset.sidebar;
		save('cs_sidebar', mini ? 'mini' : null);
	}

	function cycleTheme() {
		theme = nextTheme;
		const root = document.documentElement;
		if (theme === 'system') delete root.dataset.theme;
		else root.dataset.theme = theme;
		save('cs_theme', theme === 'system' ? null : theme);
	}

	const fmt = (n: number) => formatNumber(n, data.dateDisplay);

	const pageOg = $derived(page.data.og as { title?: string; description?: string } | undefined);
	const ogTitle = $derived(
		pageOg?.title ?? (current ? `${current.label} · Crag Stats` : 'Crag Stats')
	);
	const ogDescription = $derived(
		pageOg?.description ?? 'Self-hosted climbing analytics for a theCrag logbook.'
	);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/manifest.webmanifest" />
	{#if data.noindex}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<!-- Share previews (#44): only when the site may be indexed, never on login/admin pages. -->
		<meta name="description" content={ogDescription} />
		<meta property="og:type" content="website" />
		<meta property="og:site_name" content="Crag Stats" />
		<meta property="og:title" content={ogTitle} />
		<meta property="og:description" content={ogDescription} />
		<meta property="og:url" content={page.url.origin + page.url.pathname} />
		<meta property="og:image" content="{page.url.origin}/og-image.png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
	<title
		>{current && page.url.pathname !== '/' ? `${current.label} · Crag Stats` : 'Crag Stats'}</title
	>
</svelte:head>

<svelte:window
	onpointerdown={onWindowPointerDown}
	onkeydown={(e) => {
		if (e.key === 'Escape') closeDrawer();
		else trapFocus(e);
	}}
/>

<div class={['app', { 'drawer-open': drawerOpen }]}>
	<header class="topbar">
		<button
			{@attach (node) => {
				toggleBtn = node;
				return () => {
					toggleBtn = undefined;
				};
			}}
			type="button"
			class="icon-btn"
			onclick={toggleSidebar}
			aria-label={drawerOpen
				? t('nav.closeMenu')
				: mini
					? t('nav.expandSidebar')
					: t('nav.collapseSidebar')}
			aria-expanded={isMobile ? drawerOpen : !mini}
			aria-controls="side-nav"
			title={mini ? t('nav.expandSidebar') : t('nav.collapseSidebar')}
		>
			<NavIcon name="sidebar" />
		</button>
		<a class="brand" href="/">
			<img class="brand-mark" src={favicon} alt="" width="34" height="34" />
			<span class="wordmark">Crag <span>Stats</span></span>
		</a>
		<div class="top-actions">
			<a
				class="icon-btn"
				href="/share"
				title={t('nav.shareEmbed')}
				aria-label={t('nav.shareEmbed')}
			>
				<NavIcon name="share" />
			</a>
			<a
				class="icon-btn github"
				href={data.githubUrl}
				target="_blank"
				rel="noreferrer"
				title={t('nav.githubRepo')}
				aria-label={t('nav.githubRepo')}
			>
				<NavIcon name="github" />
			</a>
			<button
				type="button"
				class="icon-btn"
				onclick={cycleTheme}
				title={t('theme.themeLabel', { current: themeLabel, next: nextThemeLabel })}
				aria-label={t('theme.themeLabel', { current: themeLabel, next: nextThemeLabel })}
			>
				<NavIcon name={THEME_ICON[theme]} />
			</button>
			<div
				class="locale-wrap"
				{@attach (node) => {
					localeWrap = node;
					return () => {
						localeWrap = undefined;
					};
				}}
			>
				<button
					type="button"
					class="icon-btn locale"
					aria-haspopup="menu"
					aria-expanded={localeMenuOpen}
					aria-controls="header-locale-menu"
					aria-label={t('language.triggerLabel', { current: currentLocaleName })}
					title={t('language.triggerLabel', { current: currentLocaleName })}
					{@attach (node) => {
						localeTrigger = node;
						return () => {
							localeTrigger = undefined;
						};
					}}
					onclick={() => {
						if (localeMenuOpen) closeLocaleMenu();
						else void openLocaleMenu();
					}}
					onkeydown={onLocaleTriggerKeydown}
				>
					<NavIcon name="globe" />
				</button>
				{#if localeMenuOpen}
					<div
						id="header-locale-menu"
						class="locale-menu"
						role="menu"
						tabindex="-1"
						aria-label={t('language.menuLabel')}
						onkeydown={onLocaleMenuKeydown}
					>
						{#each ENABLED_LOCALES as locale, index (locale)}
							<button
								type="button"
								class="locale-item"
								role="menuitemradio"
								aria-checked={locale === currentLocale}
								tabindex={index === localeFocusIndex ? 0 : -1}
								{@attach (node) => {
									localeItems[index] = node;
									return () => {
										localeItems[index] = undefined;
									};
								}}
								onfocus={() => (localeFocusIndex = index)}
								onclick={() => void chooseLocale(locale)}
							>
								<span>{LOCALE_METADATA[locale].nativeName}</span>
								{#if locale === currentLocale}
									<span class="tick" aria-hidden="true">✓</span>
								{/if}
							</button>
						{/each}
					</div>
				{/if}
			</div>
			{#if data.showSettings}
				<a
					class="icon-btn"
					href="/settings"
					title={t('settings.title')}
					aria-label={t('settings.title')}
				>
					<NavIcon name="settings" />
				</a>
			{/if}
			{#if data.authEnabled && data.authed}
				<form method="POST" action="/logout" class="logout">
					<button
						type="submit"
						class="icon-btn"
						title={t('nav.signOut')}
						aria-label={t('nav.signOut')}
					>
						<NavIcon name="logout" />
					</button>
				</form>
			{/if}
		</div>
	</header>

	<!-- Off-screen drawer is inert on mobile so hidden links aren't tabbable. -->
	<aside
		{@attach (node) => {
			sideEl = node;
			return () => {
				sideEl = undefined;
			};
		}}
		class="side"
		id="side-nav"
		aria-label={t('nav.primaryNav')}
		inert={isMobile && !drawerOpen}
	>
		<nav>
			{#each groups as group, gi (gi)}
				{#if gi > 0}<hr />{/if}
				{#each group as link (link.href)}
					<a
						href={link.href}
						class={{ active: isActive(link.href) }}
						aria-current={isActive(link.href) ? 'page' : undefined}
					>
						<span class="ico"><NavIcon name={link.icon} /></span>
						<span class="label">{link.label}</span>
						{#if link.count}
							<span class="count">{fmt(link.count)}</span>
						{/if}
						<span class="tip" aria-hidden="true">{link.label}</span>
					</a>
				{/each}
			{/each}
		</nav>
		<div class="side-foot">
			<!-- The top bar drops its GitHub icon on narrow screens; keep the link reachable here. -->
			<a class="gh-drawer" href={data.githubUrl} target="_blank" rel="noreferrer">
				<NavIcon name="github" size={16} />
				<span>{t('nav.github')}</span>
			</a>
			<a
				class="ver"
				href="{data.githubUrl}/releases"
				target="_blank"
				rel="noreferrer"
				title={data.latestVersion
					? t('nav.updateAvailable', {
							current: data.appVersion,
							latest: data.latestVersion
						})
					: t('nav.installedVersion')}
			>
				{data.appVersion}{#if data.latestVersion}<span class="ver-latest">
						({t('nav.latestVersion', { version: data.latestVersion })})
					</span>{/if}
			</a>
		</div>
	</aside>
	<button
		type="button"
		class="backdrop"
		tabindex="-1"
		aria-label={t('nav.closeMenu')}
		onclick={closeDrawer}
	></button>

	<div class="content">
		{#if current}
			<div class="crumb">
				<NavIcon name="home" size={15} />
				<span>{current.label}</span>
			</div>
		{/if}
		<main>
			{@render children()}
		</main>
		<footer>
			<p>
				{t('footer.selfHosted')} · AGPL-3.0 · {t('footer.dataFrom')}
				<a href="https://www.thecrag.com/" target="_blank" rel="noreferrer">
					{t('footer.theCrag')}
				</a>
				·
				<a href={data.githubUrl} target="_blank" rel="noreferrer">{data.appVersion}</a>
				· <a href="/offline" data-sveltekit-reload>{t('footer.offlineCopy')}</a>
			</p>
		</footer>
	</div>
</div>

<style>
	.app {
		--side: var(--side-w);
		min-height: 100vh;
	}
	:global(html[data-sidebar='mini']) .app {
		--side: var(--side-mini-w);
	}

	/* ---------- Top bar ---------- */
	.topbar {
		position: fixed;
		inset: 0 0 auto 0;
		height: var(--header-h);
		z-index: 40;
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0 1rem 0 0.9rem;
		background: var(--paper);
		border-bottom: 1px solid var(--line);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--ink);
		min-width: 0;
	}
	.brand-mark {
		flex-shrink: 0;
		display: block;
	}
	.wordmark {
		font-size: 1.2rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		white-space: nowrap;
	}
	.wordmark span {
		color: var(--brand);
	}
	.top-actions {
		margin-left: auto;
		display: flex;
		align-items: center;
		gap: 0.15rem;
	}
	.icon-btn {
		display: inline-grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 0.6rem;
		border: 0;
		background: transparent;
		color: var(--ink-muted);
		cursor: pointer;
		transition:
			background 0.15s,
			color 0.15s;
	}
	.icon-btn:hover {
		background: var(--surface-3);
		color: var(--ink);
	}
	.locale-wrap {
		position: relative;
		display: flex;
	}
	.locale-menu {
		position: absolute;
		top: calc(100% - 0.15rem);
		right: 0;
		z-index: 60;
		min-width: 10.5rem;
		max-block-size: calc(100vh - var(--header-h) - 0.5rem);
		max-block-size: calc(100dvh - var(--header-h) - 0.5rem);
		overflow-y: auto;
		overscroll-behavior-y: contain;
		margin: 0;
		padding: 0.3rem;
		display: grid;
		gap: 0.1rem;
		background: var(--paper);
		border: 1px solid var(--line);
		border-radius: 0.7rem;
		box-shadow: var(--shadow);
	}
	.locale-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		width: 100%;
		padding: 0.5rem 0.6rem;
		border: 0;
		border-radius: 0.45rem;
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.9rem;
		text-align: left;
		cursor: pointer;
	}
	.locale-item:hover,
	.locale-item:focus-visible {
		background: var(--surface-3);
		color: var(--ink);
	}
	.locale-item:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
	.locale-item[aria-checked='true'] {
		font-weight: 700;
	}
	.tick {
		color: var(--accent);
		font-size: 0.85rem;
	}
	.logout {
		display: contents;
	}

	/* ---------- Sidebar ---------- */
	.side {
		position: fixed;
		top: var(--header-h);
		bottom: 0;
		left: 0;
		width: var(--side);
		z-index: 30;
		display: flex;
		flex-direction: column;
		background: var(--paper);
		border-right: 1px solid var(--line);
		padding: 0.9rem 0.7rem;
		overflow-y: auto;
		overflow-x: hidden;
		transition: width 0.2s ease;
	}
	.side nav {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		flex: 1;
	}
	.side hr {
		border: 0;
		border-top: 1px solid var(--line);
		margin: 0.55rem 0.35rem;
	}
	.side nav a {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		height: 2.6rem;
		padding: 0 0.7rem;
		border-radius: 0.6rem;
		color: var(--ink);
		font-weight: 600;
		font-size: 0.92rem;
		white-space: nowrap;
		transition:
			background 0.15s,
			color 0.15s;
	}
	.ico {
		display: inline-grid;
		place-items: center;
		flex-shrink: 0;
		color: var(--ink-muted);
	}
	.side nav a:hover {
		background: var(--surface-2);
	}
	.side nav a.active {
		background: var(--accent-soft);
		color: var(--accent);
	}
	.side nav a.active .ico {
		color: var(--accent);
	}
	.label {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.count {
		font-size: 0.75rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		color: var(--ink);
		background: color-mix(in srgb, var(--accent) 14%, var(--paper));
		border-radius: 999px;
		padding: 0.1rem 0.55rem;
	}
	.tip {
		display: none;
	}
	.side-foot {
		display: flex;
		justify-content: center;
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
	}
	.ver {
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--ink-muted);
		background: var(--surface-3);
		border-radius: 0.4rem;
		padding: 0.15rem 0.55rem;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}
	.ver:hover {
		color: var(--ink);
	}
	.gh-drawer {
		display: none;
	}

	/* Mini (icon rail) — desktop only */
	@media (min-width: 861px) {
		:global(html[data-sidebar='mini']) .side {
			padding-inline: 0.75rem;
			overflow: visible;
		}
		:global(html[data-sidebar='mini']) .side nav a {
			justify-content: center;
			padding: 0;
		}
		:global(html[data-sidebar='mini']) .label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
			white-space: nowrap;
		}
		:global(html[data-sidebar='mini']) .count {
			display: none;
		}
		:global(html[data-sidebar='mini']) .ver {
			font-size: 0.65rem;
			padding: 0.1rem 0.35rem;
		}
		:global(html[data-sidebar='mini']) .ver-latest {
			display: none;
		}
		:global(html[data-sidebar='mini']) .side nav a:hover .tip,
		:global(html[data-sidebar='mini']) .side nav a:focus-visible .tip {
			display: block;
			position: absolute;
			left: calc(100% + 0.65rem);
			top: 50%;
			transform: translateY(-50%);
			background: var(--ink);
			color: var(--paper);
			font-size: 0.8rem;
			font-weight: 600;
			padding: 0.3rem 0.6rem;
			border-radius: 0.4rem;
			pointer-events: none;
			box-shadow: var(--shadow);
			z-index: 50;
		}
	}

	.backdrop {
		display: none;
	}

	/* ---------- Content ---------- */
	.content {
		margin-left: var(--side);
		padding: calc(var(--header-h) + 1.1rem) 1.5rem 2.5rem;
		min-width: 0;
		transition: margin-left 0.2s ease;
	}
	.content main {
		min-width: 0;
		max-width: 100%;
		overflow-x: clip;
	}
	.crumb {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--ink);
		margin-bottom: 0.9rem;
	}
	.crumb :global(svg) {
		color: var(--ink-muted);
	}
	footer {
		margin-top: 2.5rem;
		color: var(--ink-muted);
		font-size: 0.85rem;
	}
	footer a {
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.side,
		.content {
			transition: none;
		}
	}

	/* ---------- Mobile: off-canvas drawer ---------- */
	@media (max-width: 860px) {
		.side {
			width: min(17rem, 82vw);
			transform: translateX(-100%);
			transition: transform 0.22s ease;
			box-shadow: none;
		}
		.drawer-open .side {
			transform: none;
			box-shadow: var(--shadow-lg);
		}
		.backdrop {
			display: block;
			position: fixed;
			inset: var(--header-h) 0 0 0;
			z-index: 25;
			border: 0;
			padding: 0;
			background: var(--scrim);
			opacity: 0;
			pointer-events: none;
			transition: opacity 0.2s;
		}
		.drawer-open .backdrop {
			opacity: 1;
			pointer-events: auto;
		}
		.content {
			margin-left: 0;
			padding: calc(var(--header-h) + 0.85rem) 0.85rem 2rem;
		}
		/* Fit the bar at 375px: tighter spacing, smaller buttons, GitHub moves to the drawer. */
		.topbar {
			gap: 0.4rem;
			padding: 0 0.5rem;
		}
		.brand {
			gap: 0.4rem;
		}
		.brand-mark {
			width: 30px;
			height: 30px;
		}
		.top-actions {
			gap: 0;
		}
		.icon-btn {
			width: 2.25rem;
			height: 2.25rem;
		}
		.top-actions .github {
			display: none;
		}
		.side-foot {
			gap: 0.6rem;
			align-items: center;
		}
		.gh-drawer {
			display: inline-flex;
			align-items: center;
			gap: 0.35rem;
			font-size: 0.8rem;
			font-weight: 700;
			color: var(--ink-muted);
		}
		.gh-drawer:hover {
			color: var(--ink);
		}
		.wordmark {
			font-size: 1.1rem;
		}
		.wordmark span {
			/* Small bold text needs 4.5:1; the bright logo orange is for larger text. */
			color: var(--accent);
		}
	}
	/* Very narrow phones: keep the mark, hide the wordmark visually (still the link's name). */
	@media (max-width: 339px) {
		.wordmark {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}
</style>
