let g_access: MIDIAccess;
let g_output: MIDIOutput | undefined;

export const midi = $state({
	outputs: [],

	init: async () => {
		if (g_access) return;

		g_access = await navigator.requestMIDIAccess();

		const outputs = [];
		for (const [, output] of g_access.outputs) {
			outputs.push(output);
		}
		midi.outputs = outputs;
	},

	setOutput: (deviceId) => {
		if (g_output?.id === deviceId) return;

		g_output?.close();

		const output = g_access?.outputs.get(deviceId);
		g_output = output;

		g_output?.open();
	}
});

export async function init() {
	midi.init();
}

export function noteOn(pitch, velocity) {
	g_output?.send([0x90, pitch, velocity]);
}

export function noteOff(pitch, velocity) {
	g_output?.send([0x80, pitch, velocity]);
}
