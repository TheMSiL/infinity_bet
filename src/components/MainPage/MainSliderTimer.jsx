import { useEffect, useState } from 'react';

const calculateTimeLeft = timerUntil => {
	const now = new Date();
	const endDate = new Date(timerUntil);
	const diff = endDate - now;

	if (diff <= 0) {
		return { days: 0, hours: 0, minutes: 0, seconds: 0 };
	}

	return {
		days: Math.floor(diff / (1000 * 60 * 60 * 24)),
		hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
		minutes: Math.floor((diff / (1000 * 60)) % 60),
		seconds: Math.floor((diff / 1000) % 60),
	};
};

const MainSliderTimer = ({ timerUntil, type, color }) => {
	const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(timerUntil));

	useEffect(() => {
		const timer = setInterval(() => {
			setTimeLeft(calculateTimeLeft(timerUntil));
		}, 1000);

		return () => clearInterval(timer);
	}, [timerUntil]);

	return (
		<>
			{type === 'modal' ? (
				<div className='mb-5 border-b-[#38414E]'>
					<div className='flex items-center gap-2 text-[#CACACA]'>
						<div className='border h-10 w-full justify-center rounded-xl border-[#38414E] font-medium text-[#667282] text-lg flex items-center gap-1'>
							<span className='font-bold text-white text-2xl'>
								{timeLeft.days}
							</span>{' '}
							д
						</div>
						<div className='border h-10 w-full justify-center rounded-xl border-[#38414E] font-medium text-[#667282] text-lg flex items-center gap-1'>
							<span className='font-bold text-white text-2xl'>
								{timeLeft.hours}
							</span>{' '}
							ч
						</div>
						<div className='border h-10 w-full justify-center rounded-xl border-[#38414E] font-medium text-[#667282] text-lg flex items-center gap-1'>
							<span className='font-bold text-white text-2xl'>
								{timeLeft.minutes}
							</span>{' '}
							м
						</div>
						<div className='border h-10 w-full justify-center rounded-xl border-[#38414E] font-medium text-[#667282] text-lg flex items-center gap-1'>
							<span className='font-bold text-white text-2xl'>
								{timeLeft.seconds}
							</span>{' '}
							с
						</div>
					</div>
				</div>
			) : (
				<div className='main_slider-item-timer text-base lg:text-lg'>
				
					<div className={`flex items-center gap-2 text-[#CACACA] ${color}-timer mb-5`}>
						<div className='main_slider-item-timer--step font-semibold flex items-center gap-1'>
							<span className='font-bold text-white'>{timeLeft.days}</span> d
						</div>
						<div className='main_slider-item-timer--step font-semibold flex items-center gap-1'>
							<span className='font-bold text-white'>{timeLeft.hours}</span> h
						</div>
						<div className='main_slider-item-timer--step font-semibold flex items-center gap-1'>
							<span className='font-bold text-white'>{timeLeft.minutes}</span> m
						</div>
						<div className='main_slider-item-timer--step font-semibold flex items-center gap-1'>
							<span className='font-bold text-white'>{timeLeft.seconds}</span> s
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default MainSliderTimer;
