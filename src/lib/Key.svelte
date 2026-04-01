<script>
	import { noteOff, noteOn } from './midi.svelte';

	let { key, pitch, children } = $props();

	let isPressed = $state(false);

	let isBlackKey = $derived([1, 3, 6, 8, 10].includes(pitch % 12));

	let bg = $derived(
		isBlackKey ? (isPressed ? 'bg-sky-400' : 'bg-sky-300') : isPressed ? 'bg-sky-100' : 'bg-sky-50'
	);

	function onmousedown() {
		isPressed = true;
	}

	function onmouseup() {
		isPressed = false;
	}

	function onkeydown(event) {
		if (event.metaKey) return;

		if (event.key == key) {
			isPressed = true;
			event.preventDefault();
		}
	}

	function onkeyup(event) {
		if (event.key == key) {
			isPressed = false;
			event.preventDefault();
		}
	}

	$effect(() => {
		if (isPressed) {
			noteOn(pitch, 100);
		} else {
			noteOff(pitch, 100);
		}
	});
</script>

<svelte:window {onkeydown} {onkeyup} />

<button class="h-10 w-10 border-1 {bg} ml-2" {onmousedown} {onmouseup}>
	{@render children()}
</button>
