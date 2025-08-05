const MessageButton = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='70'
			height='70'
			viewBox='0 0 48 54'
			fill='none'
			className='fixed bottom-3 right-4 z-[400]'
		>
			<g filter='url(#filter0_bd_1_1335)'>
				<rect x='7' y='7' width='40' height='40' rx='12' fill='#FF614C' />
			</g>
			<path
				d='M18 36V19.8C18 19.305 18.1764 18.8814 18.5292 18.5292C18.882 18.177 19.3056 18.0006 19.8 18H34.2C34.695 18 35.1189 18.1764 35.4717 18.5292C35.8245 18.882 36.0006 19.3056 36 19.8V30.6C36 31.095 35.8239 31.5189 35.4717 31.8717C35.1195 32.2245 34.6956 32.4006 34.2 32.4H21.6L18 36ZM21.6 28.8H28.8V27H21.6V28.8ZM21.6 26.1H32.4V24.3H21.6V26.1ZM21.6 23.4H32.4V21.6H21.6V23.4Z'
				fill='white'
			/>
			<defs>
				<filter
					id='filter0_bd_1_1335'
					x='-3.6'
					y='-3.6'
					width='61.2'
					height='61.2'
					filterUnits='userSpaceOnUse'
					colorInterpolationFilters='sRGB'
				>
					<feFlood floodOpacity='0' result='BackgroundImageFix' />
					<feGaussianBlur in='BackgroundImageFix' stdDeviation='5.3' />
					<feComposite
						in2='SourceAlpha'
						operator='in'
						result='effect1_backgroundBlur_1_1335'
					/>
					<feColorMatrix
						in='SourceAlpha'
						type='matrix'
						values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
						result='hardAlpha'
					/>
					<feOffset />
					<feGaussianBlur stdDeviation='3.4' />
					<feComposite in2='hardAlpha' operator='out' />
					<feColorMatrix
						type='matrix'
						values='0 0 0 0 1 0 0 0 0 0.380392 0 0 0 0 0.298039 0 0 0 0.3 0'
					/>
					<feBlend
						mode='normal'
						in2='effect1_backgroundBlur_1_1335'
						result='effect2_dropShadow_1_1335'
					/>
					<feBlend
						mode='normal'
						in='SourceGraphic'
						in2='effect2_dropShadow_1_1335'
						result='shape'
					/>
				</filter>
			</defs>
		</svg>
	);
};

export default MessageButton;
