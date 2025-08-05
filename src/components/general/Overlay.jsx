const Overlay = ({ children, onClose, type }) => {
	return (
		<div className={type ? `overlay_${type}` : 'overlay'} onClick={onClose}>
			{children}
		</div>
	);
};

export default Overlay;
