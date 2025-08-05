import { NavLink } from 'react-router-dom';

const rake = 2.99;

const ProfileRake = () => {
	const [integerPart, decimalPart] = rake.toFixed(2).split('.');
	return (
		<NavLink
			to='/profile/bonuses'
			className='sm:p-[30px] p-[20px] group flex items-center justify-between lg:justify-start gap-8 2xl:gap-10 bg-[#27313D] border border-transparent hover:border-[#FF614c] rounded-2xl'
		>
			<div className='flex flex-col 2xl:text-lg text-base font-semibold'>
				<p>Available rakeback</p>
				<p>
					$ {integerPart}
					<span className='text-[#485565]'>.{decimalPart}</span>
				</p>
			</div>
			<svg
				xmlns='http://www.w3.org/2000/svg'
				viewBox='0 0 20 22'
				fill='none'
				className='w-[20px] 2xl:w-[30px] h-[22px] 2xl:h-[36px] fill-[#FF614C] transition-none group-hover:fill-white'
			>
				<g filter='url(#filter0_d_549_8819)'>
					<path d='M9.2341 14.6697L12.6179 11.7841C12.739 11.681 12.8351 11.5586 12.9007 11.4238C12.9663 11.289 13 11.1445 13 10.9986C13 10.8527 12.9663 10.7082 12.9007 10.5734C12.8351 10.4387 12.739 10.3162 12.6179 10.2132L9.23411 7.32757C8.41101 6.62566 7 7.12702 7 8.1186L7 13.8898C7 14.8814 8.41101 15.3716 9.2341 14.6697Z' />
				</g>
				<defs>
					<filter
						id='filter0_d_549_8819'
						x='0.2'
						y='0.2'
						width='19.6'
						height='21.6'
						filterUnits='userSpaceOnUse'
						colorInterpolationFilters='sRGB'
					>
						<feFlood floodOpacity='0' result='BackgroundImageFix' />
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
							in2='BackgroundImageFix'
							result='effect1_dropShadow_549_8819'
						/>
						<feBlend
							mode='normal'
							in='SourceGraphic'
							in2='effect1_dropShadow_549_8819'
							result='shape'
						/>
					</filter>
				</defs>
			</svg>
		</NavLink>
	);
};

export default ProfileRake;
