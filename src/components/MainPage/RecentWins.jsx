import { useEffect, useState, useRef } from 'react';
import { recent_wins } from '../../data';


const RecentWins = () => {

	const [playersOnline, setPlayersOnline] = useState(32318);
	const containerRef = useRef(null);

	useEffect(() => {
		const interval = setInterval(() => {
			setPlayersOnline(prev => {
				const randomChange = Math.floor(Math.random() * 1001) - 500;
				return Math.max(0, prev + randomChange);
			});
		}, 10000);

		return () => clearInterval(interval);
	}, []);
	return (
		<div className='grid gap-7 mb-10 480:mb-14'>
			<div className='flex items-center gap-[6px] text-lg justify-between'>
				<h3 className='font-bold text-xl 480:text-xl sm:text-2xl'>Recent big wins</h3>
				<div className='flex items-center gap-[6px]'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='34'
						height='29'
						viewBox='0 0 34 29'
						fill='none'
					>
						<g filter='url(#filter0_d_1_27458)'>
							<path
								d='M21 20V22H7V20C7 20 7 16 14 16C21 16 21 20 21 20ZM17.5 10.5C17.5 9.8078 17.2947 9.13111 16.9101 8.55554C16.5256 7.97997 15.9789 7.53137 15.3394 7.26646C14.6999 7.00155 13.9961 6.93224 13.3172 7.06729C12.6382 7.20234 12.0146 7.53568 11.5251 8.02516C11.0356 8.51465 10.7023 9.13829 10.5673 9.81722C10.4322 10.4962 10.5015 11.1999 10.7664 11.8394C11.0313 12.479 11.4799 13.0256 12.0555 13.4102C12.6311 13.7948 13.3078 14 14 14C14.9283 14 15.8185 13.6313 16.4749 12.9749C17.1313 12.3185 17.5 11.4283 17.5 10.5ZM20.94 16C21.5547 16.4758 22.0578 17.0805 22.4137 17.7715C22.7696 18.4626 22.9697 19.2233 23 20V22H27V20C27 20 27 16.37 20.94 16ZM20 7.00004C19.3118 6.99684 18.6388 7.20257 18.07 7.59004C18.6774 8.43877 19.0041 9.45632 19.0041 10.5C19.0041 11.5438 18.6774 12.5613 18.07 13.41C18.6388 13.7975 19.3118 14.0032 20 14C20.9283 14 21.8185 13.6313 22.4749 12.9749C23.1313 12.3185 23.5 11.4283 23.5 10.5C23.5 9.57178 23.1313 8.68154 22.4749 8.02516C21.8185 7.36879 20.9283 7.00004 20 7.00004Z'
								fill='#25CF30'
							/>
						</g>
						<defs>
							<filter
								id='filter0_d_1_27458'
								x='0.2'
								y='0.2'
								width='33.6'
								height='28.6'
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
									values='0 0 0 0 0.145573 0 0 0 0 0.8125 0 0 0 0 0.190034 0 0 0 0.3 0'
								/>
								<feBlend
									mode='normal'
									in2='BackgroundImageFix'
									result='effect1_dropShadow_1_27458'
								/>
								<feBlend
									mode='normal'
									in='SourceGraphic'
									in2='effect1_dropShadow_1_27458'
									result='shape'
								/>
							</filter>
						</defs>
					</svg>
					<span className='font-semibold sm:text-base text-sm'>
						{' '}
						{playersOnline.toLocaleString()} players online
					</span>
				</div>
			</div>
			<div
				ref={containerRef}
				className='flex items-center gap-5 overflow-hidden'
				style={{ width: '100%' }}
			>
				<div className='recent-win-items items-center gap-5 flex flex-shrink-0'>
					{recent_wins.map((item, index) => (
						<div className='flex flex-col recent-win-item' key={index}>
							<img
								src={item.img}
								className='lg:w-[200px] h-[120px] w-[150px] lg:h-[150px] rounded-xl object-cover'
							/>
							<p className='text-[#ACB0B6] font-semibold mt-2'>
								{item.username}
							</p>
							<span className='block mt-1 font-semibold text-[#25CF30]'>
								{item.win}
							</span>
						</div>
					))}
				</div>
				<div className='recent-win-items items-center gap-5 flex flex-shrink-0'>
					{recent_wins.map((item, index) => (
						<div className='flex flex-col recent-win-item' key={index}>
							<img
								src={item.img}
								className='lg:w-[200px] h-[120px] w-[150px] lg:h-[150px] rounded-xl object-cover'
							/>
							<p className='text-[#ACB0B6] font-semibold mt-2'>
								{item.username}
							</p>
							<span className='block mt-1 font-semibold text-[#25CF30]'>
								{item.win}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default RecentWins;
