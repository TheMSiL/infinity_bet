import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../../assets/logo.svg';
import { AppContext } from '../../../context/AppContext';
import FreeReward from './FreeReward';
import HeaderNav from './HeaderNav';
import Notification from './Notification';

const Header = () => {
	const { currentCurrency, balance, isAuth, setIsAsideOpen } =
		useContext(AppContext);
	return (
		<header className='py-[15px] px-3 480:px-5 sm:px-[30px] header z-[999] border-b border-b-[#435265] w-full max-w-[1920px] top-0 left-[-30px] bg-[#27313D]'>
			<div className='flex items-center gap-4'>
				<NavLink
					to='/'
					className='flex items-center gap-3 md:w-[250px] lg:w-[200px] 2xl:w-[290px] flex-shrink-0'
				>
					<img
						className='480:w-[45px] w-10 480:h-[45px] h-10 cursor-pointer'
						src={logo}
						alt='logo'
					/>
					<p className='text-[#FF614C] md:block hidden font-bold text-xl font-syne'>
						Infinity Bet
					</p>
				</NavLink>
				<div className='flex items-center justify-end md:justify-between w-full'>
					<FreeReward />
					<nav className='lg:block hidden'>
						<HeaderNav />
					</nav>
					{isAuth ? (
						<div className='flex items-center gap-2'>
							<div className='rounded-[12px] relative min-w-[175px] sm:min-w-[220px] xl:min-w-[280px] bg-[#212933] border border-[#364252] h-[45px] flex items-center gap-3 sm:gap-8'>
								<div className='flex items-center h-10 480:h-[45px] gap-2 py-[9px] px-[11px]'>
									<div className='w-[22px] text-[#FF614C] h-[22px] rounded-[22px] bg-[#293039] flex items-center justify-center'>
										{currentCurrency?.symbol || '$'}
									</div>
									<p className='font-bold xl:text-base text-sm'>
										{balance || '426000.52'}
									</p>
								</div>
								<NavLink
									to='/profile/deposit'
									className='flex items-center h-10 480:h-[45px] justify-center xl:text-base text-sm gap-2 absolute right-0 header_btn xl:w-[136px] w-[45px] sm:w-[90px]'
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										width='12'
										height='12'
										viewBox='0 0 12 12'
										fill='none'
									>
										<path
											d='M1.6 6.59586H5.25V10.2174C5.25 10.6302 5.58685 10.9629 6 10.9629C6.41315 10.9629 6.75 10.6302 6.75 10.2174V6.59586H10.4C10.8131 6.59586 11.15 6.26314 11.15 5.85035C11.15 5.43756 10.8131 5.10484 10.4 5.10484H6.75V1.48327C6.75 1.07047 6.41315 0.737756 6 0.737756C5.58685 0.737756 5.25 1.07047 5.25 1.48327V5.10484H1.6C1.18685 5.10484 0.85 5.43756 0.85 5.85035C0.85 6.26314 1.18685 6.59586 1.6 6.59586Z'
											fill='white'
											stroke='white'
											strokeWidth='0.3'
										/>
									</svg>
									<span className='sm:block hidden'>Deposit</span>
								</NavLink>
							</div>
							<Notification />
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='45'
								height='45'
								viewBox='0 0 40 40'
								fill='none'
								className='md:hidden block 480:w-[45px] 480:h-[45px] w-10 h-10'
								onClick={() => setIsAsideOpen(prev => !prev)}
							>
								<rect width='40' height='40' rx='12' fill='#2F3A46' />
								<path
									d='M9 17C9 16.4477 9.35178 16 9.78571 16H30.2143C30.6482 16 31 16.4477 31 17C31 17.5523 30.6482 18 30.2143 18H9.78571C9.35178 18 9 17.5523 9 17Z'
									fill='#9AACC6'
								/>
								<path
									d='M9 22C9 21.4477 9.35178 21 9.78571 21H20.7143C21.1482 21 21.5 21.4477 21.5 22C21.5 22.5523 21.1482 23 20.7143 23H9.78571C9.35178 23 9 22.5523 9 22Z'
									fill='#9AACC6'
								/>
							</svg>
						</div>
					) : (
						<div className='flex items-center gap-2'>
							<NavLink
								className='red_button xl:text-base text-sm w-[150px] sm:w-[200px] xl:w-[250px] 2xl:h-[50px] h-10 480:h-[45px] flex items-center justify-center font-semibold'
								to='/authorize'
							>
								Login
							</NavLink>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='45'
								height='45'
								viewBox='0 0 40 40'
								fill='none'
								className='md:hidden block 480:w-[45px] 480:h-[45px] w-10 h-10'
								onClick={() => setIsAsideOpen(prev => !prev)}
							>
								<rect width='40' height='40' rx='12' fill='#2F3A46' />
								<path
									d='M9 17C9 16.4477 9.35178 16 9.78571 16H30.2143C30.6482 16 31 16.4477 31 17C31 17.5523 30.6482 18 30.2143 18H9.78571C9.35178 18 9 17.5523 9 17Z'
									fill='#9AACC6'
								/>
								<path
									d='M9 22C9 21.4477 9.35178 21 9.78571 21H20.7143C21.1482 21 21.5 21.4477 21.5 22C21.5 22.5523 21.1482 23 20.7143 23H9.78571C9.35178 23 9 22.5523 9 22Z'
									fill='#9AACC6'
								/>
							</svg>
						</div>
					)}
				</div>
			</div>
		</header>
	);
};

export default Header;
