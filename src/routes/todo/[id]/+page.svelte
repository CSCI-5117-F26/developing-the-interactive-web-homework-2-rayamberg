<script lang="ts">
	import AuthPanel from '#lib/components/AuthPanel.svelte';
	import TodoDetail from '#lib/components/TodoDetail.svelte';

	let { data } = $props();
	let todo = $derived(data.todo);
	let categories = $derived(data.categories);
</script>

<section class="section">
	<div class="container">
		<div class="columns is-centered">
			<div class="column is-half">
				<AuthPanel />
				<p class="mb-4"><a href="/todos">Back to todos</a></p>
				<TodoDetail {todo} {categories} />
			</div>
		</div>
	</div>
</section>
