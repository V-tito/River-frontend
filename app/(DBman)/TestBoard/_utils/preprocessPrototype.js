export default function preprocessPrototype(prototype) {
	const res = prototype;
	res.maxInputs = res.maxInputs ?? 32;
	res.maxOutputs = res.maxOutputs ?? 24;
	res.protocolVersion = res.protocolVersion ?? 1;
	if ('id' in res) delete res.id;
	return res;
}
