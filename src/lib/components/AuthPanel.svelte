<!-- AuthPanel: simple component that shows the user's e-mail when they are 
logged in along with a Sign Out button with associated TypeScript. That's it. -->
<script lang="ts">
	import { authClient } from '#lib/auth-client.js';
	const session = authClient.useSession();
	import { goto } from '$app/navigation';

    async function signOut() {
       await authClient.signOut();
       // invalidateAll below is like a reset: forces data refresh
       await goto('/', { invalidateAll: true}) 
    }
</script>

 {#if $session.data }
 <p>Signed in: {$session.data.user.email} 
<button class="button is-small" onclick={signOut}>Sign Out</button></p>
{/if}