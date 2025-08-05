import { useState, useEffect } from 'react';
import MainSliderTimer from './MainSliderTimer';

const TournamentModal = ({ data, onClose }) => {
	const [isClicked, setIsClicked] = useState(data.isClicked);

	const handleJoinFromModal = () => {
		if (!isClicked) {
			setIsClicked(true);
			data.onJoin(data.index);
		}
	};

	useEffect(() => {
		setIsClicked(data.isClicked);
	}, [data.isClicked]);

	return (
		<div
			className='max-w-[1920px] mx-auto relative'
			onClick={e => e.stopPropagation()}
		>
			<div className='relative bg-[#2A313B] tournamentM_height overflow-auto rounded-xl 480:w-[430px] px-5 pb-5'>
				<div className='fixed pt-5 bg-[#2A313B] flex flex-col gap-3 tournamentM_width 480:w-[390px]'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='13'
						height='13'
						viewBox='0 0 13 13'
						fill='none'
						className='absolute top-3 right-0 cursor-pointer'
						onClick={onClose}
					>
						<path
							d='M1.1967 1.19673C1.54817 0.845262 2.11802 0.845262 2.46949 1.19673L11.8033 10.5305C12.1548 10.882 12.1548 11.4519 11.8033 11.8033C11.4518 12.1548 10.882 12.1548 10.5305 11.8033L1.1967 2.46953C0.845227 2.11805 0.845227 1.54821 1.1967 1.19673Z'
							fill='#8793A5'
						/>
						<path
							d='M1.1967 11.8033C0.845227 11.4519 0.845228 10.882 1.1967 10.5305L10.5305 1.19673C10.882 0.845262 11.4518 0.845262 11.8033 1.19673C12.1548 1.54821 12.1548 2.11805 11.8033 2.46953L2.46949 11.8033C2.11802 12.1548 1.54817 12.1548 1.1967 11.8033Z'
							fill='#8793A5'
						/>
					</svg>
					<h3 className='text-2xl font-bold'>{data.title}</h3>
					<MainSliderTimer type='modal' timerUntil={data.timer_until} />
				</div>
				<div className='mt-[125px] pb-3'>
					<div className='rounded-[16px] w-full p-4 text-center mb-5 flex flex-col gap-2 bg-[#3A4351]'>
						<p className='text-lg'>💸 Призовой фонд</p>
						<p className='text-[#25CF30] font-bold text-[28px]'>
							{data.details_info.prize}
						</p>
					</div>
					<div>
						<p className='mb-3 font-medium text-[#94A0B1]'>Правила:</p>
						<div className='flex flex-col gap-3 font-medium'>
							{data.details_info.rules.map((paragraph, index) => (
								<p
									key={index}
									dangerouslySetInnerHTML={{ __html: paragraph }}
								/>
							))}
						</div>

						<button
							onClick={handleJoinFromModal}
							disabled={isClicked}
							className={`text-[#1A1F25] font-semibold w-full mt-5 h-[45px] flex items-center justify-center rounded-xl border ${
								isClicked
									? 'bg-gray-300 text-gray-500 cursor-not-allowed'
									: 'bg-white hover:bg-transparent hover:text-white'
							}`}
						>
							{isClicked ? 'Play' : '🎰 Play in'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TournamentModal;
