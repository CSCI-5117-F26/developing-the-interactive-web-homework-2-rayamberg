<!-- TodoDetail: the card component that the user sees when click on a Todo and
are seeing its /todo/:id page. It contains the TodoItemControls and
CategoryDropdown sub components.  There is an associated form action update on
this page itself which in combination with a built-in edit mode, allows the user
to change the Todo text on the backend. This form action is defined in the
page.server file using it -->
<script lang="ts">
	import TodoItemControls from './TodoToggleDone.svelte';
	import CategoryDropdown from './CategoryDropdown.svelte';
	import type { Category, Todo } from '#lib/types.ts';

	let { todo, categories }: {todo: Todo, categories: Category[]} = $props();
	let edit_mode = $state(false);

    function focus(element: HTMLElement) {
        element.focus();
    }
</script>

<div class="card">
	<header class="card-header">
		<p class="card-header-title">Todo</p>
	</header>
	<div class="card-content">
        {#if edit_mode}
        <form method="POST" action="?/update">
                    <input type="hidden" name="id" value={todo.id} />
                    <textarea use:focus class="textarea has-text-weight-light is-size-3 is-primary" name="text" value={todo.text}></textarea>
		<footer class="card-footer">
					<button class="card-footer-item button is-primary is-light">Save</button>
					<button
						class="card-footer-item button is-secondary is-light"
						onclick={() => {
							edit_mode = false;
						}}>Cancel</button
					>
		</footer>
				</form>
                {:else}
        <div class="is-size-2 has-text-weight-light mb-4">{todo.text}</div>
		<div class="is-flex is-justify-content-space-between mb-2">
   
			<div class="is-flex"><TodoItemControls {todo} /><span class="ml-2">Done</span></div>
			<div class="is-flex">Category: <CategoryDropdown {todo} {categories} /></div>
		</div>
		<footer class="card-footer">
				<button
					class="card-footer-item button is-primary is-light"
					onclick={() => {
						edit_mode = true;
					}}>Edit</button
				>
        </footer>
        {/if}
	</div>
</div>
