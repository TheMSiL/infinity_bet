export const copyToClipboard = (text, setCopied) => {
	navigator.clipboard
		.writeText(text)
		.then(() => {
			setCopied(prev => ({ ...prev, [text]: true }));
			setTimeout(() => setCopied(prev => ({ ...prev, [text]: false })), 2000);
		})
		.catch(err => console.error('Failed to copy text: ', err));
};
