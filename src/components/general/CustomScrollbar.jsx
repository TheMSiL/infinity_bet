import { Scrollbars } from 'react-custom-scrollbars-2';

const CustomScrollbar = ({ children }) => {
	return (
		<Scrollbars
			style={{ height: 260, borderRadius: '0 0 16px 16px' }}
			renderThumbVertical={props => (
				<div
					{...props}
					style={{
						width: '3px',
						borderRadius: '16px',
						maxHeight: '130px',
						backgroundColor: '#ff614c',
					}}
				/>
			)}
		>
			{children}
		</Scrollbars>
	);
};

export default CustomScrollbar;
