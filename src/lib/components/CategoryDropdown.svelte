<!-- CategoryDropdown: A simple dropdown menu showing the user's available
 categories. Calls a form action called updateCat (defined in associated
 page.server.ts files) -->
<script lang="ts">
	import type { Todo, Category } from '#lib/types.ts';
	import { enhance } from '$app/forms';
	let { todo, categories }: {todo: Todo, categories: Category[]} = $props();
</script>

<form method="POST" action="?/updateCat" use:enhance>
	<input type="hidden" name="id" value={todo.id} />
	<select id="cat-select" name="category" onchange={(e) => e.currentTarget.form?.requestSubmit()}>
		<option value="" selected={!todo.category}>(No category)</option>
		{#each categories as category (category.id)}
			<option value={category.name} selected={category.name === todo.category}>
				{category.name}
			</option>
		{/each}
	</select>
</form>
