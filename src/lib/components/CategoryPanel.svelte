<!-- CategoryPanel: this component is the box that contains the different
  categories in pill form, as well as the input form to create new categories.
  It contains calls to form actoins createCat (the input form) and deleteCat
  (clicking the X on the pills), defined in the page server files -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import type { Category } from '#lib/types.ts';

	let { categories }: { categories: Category[] } = $props();
</script>

<div class="box content">
	{#each categories as category (category.id)}
		<span class="tag is-link is-light m-2"><a class="has-text-black" href="/todos/{category.name}">{category.name}</a>
        <form method="POST" action="?/deleteCat" use:enhance={({ cancel }) => {
			if (!confirm(`Are you sure you want to delete ${category.name}?`)) {
				cancel();
			}
		}}>
            <input type="hidden" name="id" value={category.id} />
            <button type="submit" class="delete is-small" title="X"></button>
        </form>
        </span> 
	{:else}
		<p>No categories created.</p>
	{/each}
	<form method="POST" action="?/createCat" use:enhance>
		<div class="field is-grouped">
			<div class="control">
				<input
					class="input is-small"
					type="text"
					name="name"
					placeholder="Add new category..."
				/>
			</div>
			<div class="control">
				<button class="button is-small is-secondary is-light" type="submit">+</button>
			</div>
		</div>
	</form>
</div>
