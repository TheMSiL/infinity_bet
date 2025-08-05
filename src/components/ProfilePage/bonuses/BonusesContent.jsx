import { useState } from 'react';
import cards from '../../../assets/bonuses/bonuses_cards.png';
import chips from '../../../assets/bonuses/bonuses_chips.svg';
import AffiliateOverview from './AffiliateOverview';
import AffiliateReferred from './AffiliateReferred';

const bets_placed = 100.5;

const BonusesContent = () => {
	const [activeAffiliate, setActiveAffiliate] = useState('overview');

	const [integerPart, decimalPart] = bets_placed.toFixed(2).split('.');
	return (
		<>
			<div className='grid xl:grid-cols-2 gap-4 mb-8 xl:mb-4'>
				<div className='rounded-2xl bg-bonuses overflow-hidden lg:py-[60px] py-[60px] px-[40px] lg:px-[66px] relative flex flex-col items-center justify-center gap-5'>
					<img
						src={chips}
						className='absolute top-3 left-[-35px] 480:left-0 md:left-[-35px] lg:left-0 2xl:opacity-100 opacity-80'
					/>
					<img
						src={cards}
						className='absolute top-3 2xl:opacity-100 opacity-80 lg:right-0 right-[-30px] 480:right-0 md:right-[-30px]'
					/>
					<h3 className='2xl:text-[26px] relative z-10 text-xl lg:text-2xl font-semibold'>
						Activate code for bonus
					</h3>
					<div className='flex rounded-xl border relative z-10 border-[#798Ef3] bg-[#396DB6] items-center justify-between xl:w-full'>
						<input
							type='text'
							placeholder='Enter bonus code'
							className='bg-transparent px-4 w-full placeholder:text-white '
						/>
						<button className='flex flex-shrink-0 items-center  justify-center rounded-xl p-[15px] 2xl:w-[159px] h-full red_button gap-[10px] font-semibold group hover:bg-white hover:text-[#FF614C]'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='16'
								height='16'
								viewBox='0 0 16 16'
								className='group-hover:fill-[#FF614C] fill-white'
							>
								<path d='M14.9997 4.05559H9.04024V7.04169H16V5.05096C16 4.50563 15.553 4.05559 14.9997 4.05559ZM1.00033 4.05559C0.446957 4.05559 0 4.50033 0 5.05096V7.04169H7.00233V4.05559H1.00033ZM1.00033 8.03706V15.0046C1.00033 15.5553 1.44729 16 2.00067 16H7.00233V8.03706H1.00033ZM13.9993 16C14.5527 16 14.9997 15.5553 14.9997 15.0046V8.03706H9.04024V16H13.9993ZM8.00266 3.05493C8.00798 3.05493 8.00798 3.06023 8.00798 3.06552H12.0093C13.3928 3.06552 14.01 2.37723 14.01 1.53541C14.01 0.693581 13.3874 0.00529453 12.0093 0.00529453C10.7163 0.00529453 9.70003 0.598279 9.00832 1.28657C8.39109 0.900066 7.60891 0.894772 6.98637 1.26539C6.29465 0.582396 5.28367 0 4.00133 0C2.61789 0 2.00067 0.688286 2.00067 1.53011C2.00067 2.37194 2.61789 3.06022 4.00133 3.06022H8.00266V3.05493ZM12.999 1.57247C12.999 1.98544 12.4563 2.07015 11.9987 2.07015H9.72664C9.72132 2.05427 9.71068 2.04368 9.70536 2.0278C10.2162 1.53541 10.9824 1.07478 11.9987 1.07478C12.4563 1.07478 12.999 1.1595 12.999 1.57247ZM3.001 1.57247C3.001 1.1595 3.54373 1.07478 4.00133 1.07478C4.99634 1.07478 5.75191 1.51952 6.2574 1.99073C6.24144 2.01721 6.2308 2.04368 6.21483 2.07015H4.00133C3.54373 2.07015 3.001 1.98015 3.001 1.57247Z' />
							</svg>
							<span className='lg:block hidden'>Activate</span>
						</button>
					</div>
				</div>

				<div className='rounded-2xl flex flex-col py-10 items-center justify-center gap-5 bg-gradient-to-r from-[#6a38ce] to-[#ce38bf] text-white'>
					<h3 className='2xl:text-[26px] text-2xl font-semibold'>Rakeback</h3>
					<div className='flex 480:flex-row flex-col items-center justify-between gap-6 lg:gap-12'>
						<div className='flex flex-col items-center gap-1 font-semibold'>
							<span className='2xl:text-base 480:text-sm text-white'>
								Bets placed in 24 hours
							</span>
							<p className='text-xl'>
								${integerPart}
								<span className='text-white text-xl'>.{decimalPart}</span>
							</p>
						</div>
						<div className='flex flex-col items-center gap-1 font-semibold'>
							<span className='2xl:text-base 480:text-sm text-white'>
								Your rakeback percent
							</span>
							<p className='text-xl'>0.1%</p>
						</div>
					</div>
				</div>
			</div>
			<div className='rounded-2xl bg-[#27313D] p-5 xl:p-[30px]'>
				<h3 className='2xl:text-[26px] text-2xl font-semibold mb-6'>
					Affiliate
				</h3>
				<div className='rounded-2xl 480:p-5 xl:p-[30px] 480:bg-[#212A35]'>
					{activeAffiliate === 'overview' ? (
						<AffiliateOverview
							activeAffiliate={activeAffiliate}
							setActiveAffiliate={setActiveAffiliate}
						/>
					) : (
						<AffiliateReferred
							activeAffiliate={activeAffiliate}
							setActiveAffiliate={setActiveAffiliate}
						/>
					)}
				</div>
			</div>
		</>
	);
};

export default BonusesContent;
