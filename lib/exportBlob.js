export default function exportBlob(data, filename) {
	const dat = typeof data == 'string' ? data : JSON.stringify(data);
	const blob = new Blob([dat], {
		type: 'text/json',
	});
	// Create a download link
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	// Set link properties
	link.href = url;
	link.download = filename;
	// Trigger download
	document.body.appendChild(link);
	link.click();
	// Clean up
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}
