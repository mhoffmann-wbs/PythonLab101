<!-- Placeholder until the missions arrive (PLAN.md, Phase 2: PCEP_prep's exercise grader). -->
<script lang="ts">
	import PageMeta from '#lib/ui/PageMeta.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.lang);
</script>

<PageMeta
	title={`${t(lang, 'missions.title')} – PythonLab101`}
	description={t(lang, 'missions.intro')}
	{lang}
/>

<div class="wrap">
	<h1>{t(lang, 'missions.title')}</h1>
	<p class="lead">{t(lang, 'missions.intro')}</p>
</div>

<style>
	.wrap {
		max-width: 46rem;
	}
	.lead {
		color: var(--ink-2);
	}
</style>
