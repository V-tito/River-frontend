export default function preprocessPrototype(prototype) {
	const res = prototype;
	const protogroup = prototype?.parentGroup?.name;
	const protoboard = prototype?.testBoard?.name;
	const protosul = prototype?.parentSul?.name;
	if (protogroup) res.parentGroup = protogroup;
	if (protoboard) res.testBoard = protoboard;
	else if (protosul) res.parentSul = protosul;
	if ('id' in res) delete res.id;
	return res;
}
