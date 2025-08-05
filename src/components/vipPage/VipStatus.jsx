import { useState } from 'react';
import { vip_data } from '../../data';
import useAppContext from '../../hooks/useAppContext';

const VipStatus = () => {
	const [currentStatus, setCurrentStatus] = useState('Bronze');
	const [currentPercent, setCurrentPercent] = useState('50%');
	const { isAsideOpen } = useAppContext();

	const vipItem = vip_data.find(item => item.name === currentStatus);
	const currentImg = vipItem ? vipItem.img : null;

	const statusImgs = vip_data.map(item => item.img);
	const currentIndex = vip_data.findIndex(item => item.name === currentStatus);

	return (
		<div className='bg-[#212A35] rounded-2xl p-5 lg:p-[30px] mb-[30px]'>
			<h3 className='mb-2 font-semibold text-2xl'>VIP Status</h3>
			<p className='mb-8 font-medium lg:text-[16px] text-[14px] leading-9 text-[#98ACC5]'>
				1. You can earn bonus XP for VIP status by making deposits.
				<br /> 2. All VIP benefits are outlined in the VIP levels.
				<span className='text-[#FF614C] block'>1$ = 1 XP.</span>
			</p>
			<div className='flex items-stretch gap-4 mb-8'>
				<div
					className={`flex-shrink-0  bg-[#293543] items-center justify-center rounded-2xl ${
						isAsideOpen
							? 'lg:flex hidden w-[80px] lg:w-[120px]'
							: 'sm:flex hidden w-[120px]'
					}`}
				>
					{currentImg && (
						<img
							src={currentImg}
							alt={currentStatus}
							className='lg:w-16 w-12 h-12 lg:h-16'
						/>
					)}
				</div>
				<div className='bg-[#293543] flex flex-col gap-3 rounded-2xl p-5 sm:p-[30px] w-full'>
					<div className='flex items-center gap-2'>
						<img className='w-6 h-6' src={currentImg} />
						<p className='font-semibold'>{vipItem.name}</p>
					</div>
					<div className='w-full bg-[#313E4D] rounded-2xl h-3'>
						<span
							style={{ width: currentPercent }}
							className='block h-full bg-[#25CF30] rounded-2xl'
						></span>
					</div>
					<div className='flex items-center justify-between sm:text-base text-sm'>
						<div className='flex items-center gap-1 font-medium text-[#98ACC5]'>
							<span className='font-semibold text-white'>{vipItem.xp}</span>
							<p>to next level</p>
						</div>
						<div className='flex items-center gap-1 font-medium text-[#98ACC5]'>
							<p>Next level</p>
							<span className='font-semibold text-white'>$50</span>
						</div>
					</div>
				</div>
			</div>

			<div className='flex items-center gap-2 lg:gap-4 w-full justify-between mb-8'>
				{statusImgs.map((item, index) => {
					// Определяем ширину заполнения полоски
					let progressWidth = '0%';
					if (index < currentIndex) progressWidth = '100%'; // До текущего статуса — 100%
					if (index === currentIndex) progressWidth = currentPercent; // У текущего статуса — 40%

					return (
						<div
							key={index}
							className={`flex items-center gap-2 lg:gap-4 ${
								index === statusImgs.length - 1
									? 'w-fit flex-shrink-0'
									: 'w-full'
							}`}
						>
							<img
								src={item}
								className={`flex-shrink-0  ${
									isAsideOpen
										? '2xl:w-[70px] w-[30px] h-[30px] lg:w-[50px] lg:h-[50px] 2xl:h-[70px]'
										: '2xl:w-[70px] 480:w-[30px] w-[20px] md:w-[40px] 480:h-[30px] h-[20px] md:h-[40px] lg:w-[50px] lg:h-[50px] 2xl:h-[70px]'
								}`}
								alt={`Status ${index}`}
							/>
							{index !== statusImgs.length - 1 && (
								<div className='w-full bg-[#313E4D] rounded-2xl h-1 lg:h-2 xl:h-3'>
									<span
										style={{ width: progressWidth }}
										className='block h-full bg-[#25CF30] rounded-2xl'
									></span>
								</div>
							)}
						</div>
					);
				})}
			</div>

			<div
				className={`grid gap-5 ${
					isAsideOpen
						? 'lg:grid-cols-2 xl:grid-cols-3'
						: 'lg:grid-cols-3 sm:grid-cols-2'
				}`}
			>
				{vip_data.map(item => (
					<div className='p-5 bg-[#293543] rounded-2xl' key={item.name}>
						<div
							className='font-semibold mb-4 rounded-lg py-2 flex items-center justify-center w-[100px]'
							style={{ background: item.bg }}
						>
							{item.name}
						</div>
						<div className='flex-col flex gap-1 mb-4 font-semibold'>
							<p className='2xl:text-[48px] text-4xl leading-10'>{item.xp}</p>
							<span className='2xl:text-base text-sm text-[#98ACC5]'>
								XP amount needed
							</span>
						</div>
						<ul className='flex flex-col gap-2'>
							{item.features.map(li => (
								<li
									key={li}
									className='flex font-medium items-center gap-3 lg:text-base text-sm '
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										width='10'
										height='10'
										viewBox='0 0 8 8'
										fill='none'
										className='flex-shrink-0'
									>
										<circle cx='4' cy='4' r='4' fill='#25CF30' />
									</svg>
									<span>{li}</span>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
};

export default VipStatus;
