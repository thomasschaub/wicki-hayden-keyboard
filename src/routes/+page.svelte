<script>
	import Key from '$lib/Key.svelte';
	import MidiOutputChooser from '$lib/MidiOutputChooser.svelte';

	import { midi } from '$lib/midi.svelte';

	let shouldShowKeyboardKeys = $state(false);

	const rows = [
		{ keys: '1234567890-=', indent: 0, rootPitch: 75 },
		{ keys: 'qwertyuiop[]', indent: 10, rootPitch: 70 },
		{ keys: "asdfghjkl;'\\", indent: 20, rootPitch: 65 },
		{ keys: '`zxcvbnm,./', indent: 5, rootPitch: 58 }
	];

	$effect(() => {
		midi.init();
	});

	function keyLabel(key, pitch) {
		return shouldShowKeyboardKeys ? key : pitchToNoteName(pitch);
	}

	function pitchToNoteName(pitch) {
		const groups = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
		const groupIdx = pitch % 12;

		const octave = Math.floor(pitch / 12) - 2;

		return groups[groupIdx] + octave;
	}
</script>

<div class="p-1">
	<div class="mb-2">
		<MidiOutputChooser />
	</div>

	<div class="mb-2">
		<label>
			<input type="checkbox" bind:checked={shouldShowKeyboardKeys} />
			Show keyboard keys
		</label>
	</div>

	{#each rows as row, index (index)}
		<div class="mb-2" style="margin-left: {row.indent}px">
			{#each row.keys as key, index (index)}
				{@const pitch = row.rootPitch + 2 * index}
				<Key {key} {pitch}>{keyLabel(key, pitch)}</Key>
			{/each}
		</div>
	{/each}
</div>
