<!-- Simple toggle of the done status of the todo item. -->
<script lang="ts">
	import type { Todo } from '#lib/types.ts';
    import { enhance } from '$app/forms';
    let { todo }: {todo: Todo} = $props();
</script>

<form method="POST" action="?/toggleDone" use:enhance>
    <input type="hidden" name="id" value={todo.id} />
    <input type="hidden" name="isDone" value={String(!todo.isDone)} />
    <input type="checkbox" checked={todo.isDone} onchange={(e) => e.currentTarget.form?.requestSubmit()} />
</form>