<script lang="ts">
	import { midi } from '$lib/midi.svelte';

	let select = $state();
	let deviceId = $state();

	$effect(() => {
		midi.setOutput(deviceId);
	});
</script>

<select bind:this={select} bind:value={deviceId} class="border-1">
	{#each midi.outputs as device (device.id)}
		<option value={device.id}>{device.name}</option>
	{/each}
</select>
