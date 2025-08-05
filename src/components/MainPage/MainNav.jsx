import { useEffect, useState } from 'react';
import cards from '../../assets/main_nav/cards.svg';
import rocket from '../../assets/main_nav/rocket.svg';
import slots from '../../assets/main_nav/slots.svg';
import star from '../../assets/main_nav/star2.svg';
import Overlay from '../general/Overlay';
import NavModal from './NavModal';

const navItems = [
	{
		title: 'Favorites',
		img: star,
	},
	{
		title: 'TOP',
		img: rocket,
	},
	{
		title: 'Games',
		img: cards,
	},
	{
		title: 'Slots',
		img: slots,
	},
];

const MainNav = () => {
	const [activeItem, setActiveItem] = useState(navItems[0]);
	const [showNavModal, setShowNavModal] = useState(false);
	const [isScrolledTo, setIsScrolledTo] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				setIsScrolledTo(entry.isIntersecting);
			},
			{ threshold: 0.5 } // Настраивайте порог для срабатывания
		);

		const target = document.getElementById('target-component');
		if (target) {
			observer.observe(target);
		}

		return () => {
			if (target) observer.unobserve(target);
		};
	}, []);

	const handleCloseModal = () => {
		setShowNavModal(false);
	};

	return (
		<div
			className={`p-5 bg-gray-700 relative rounded-[12px] grid gap-3 ${
				!isScrolledTo
					? 'left-[-20px] 480:left-0 w-[110%] 480:w-full'
					: 'left-0 w-full'
			}`}
		>
			<div className='flex items-center gap-3'>
				<div className='relative flex items-center justify-between w-full '>
					<input
						className='w-full py-[14px] pr-[95px] pl-[18px] rounded-[12px] border border-[#373F4A] bg-[#252B34]'
						type='text'
						placeholder='Поиск по играм'
					/>
					<button className='absolute right-0 randomize_btn search_btn font-semibold 480:hover:scale-95'>
						<span className='480:block hidden'>Search</span>
						<svg
							width='24'
							height='25'
							viewBox='0 0 24 25'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
							className='480:hidden block'
						>
							<g id='search'>
								<path
									id='search_2'
									fillRule='evenodd'
									clipRule='evenodd'
									d='M17.1528 16.0604C19.7388 12.7392 19.5053 7.93414 16.4521 4.88095C13.146 1.57484 7.7857 1.57484 4.47959 4.88095C1.17347 8.18707 1.17347 13.5473 4.47959 16.8534C7.53277 19.9066 12.3378 20.1402 15.6591 17.5542C15.6734 17.5704 15.6883 17.5862 15.7038 17.6017L20.1935 22.0914C20.6068 22.5047 21.2768 22.5047 21.6901 22.0914C22.1033 21.6782 22.1033 21.0081 21.6901 20.5949L17.2004 16.1052C17.1849 16.0897 17.169 16.0748 17.1528 16.0604ZM14.9555 6.37751C17.4351 8.8571 17.4351 12.8773 14.9555 15.3569C12.4759 17.8365 8.45573 17.8365 5.97615 15.3569C3.49656 12.8773 3.49656 8.8571 5.97615 6.37751C8.45573 3.89793 12.4759 3.89793 14.9555 6.37751Z'
									fill='#FFF'
								/>
							</g>
						</svg>
					</button>
				</div>
				<button className='randomize_btn'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='20'
						height='20'
						viewBox='0 0 20 20'
						fill='none'
					>
						<g clipPath='url(#clip0_1_27356)'>
							<path
								d='M10.8226 9.75267L18.5777 4.86167C18.2846 4.40536 17.8864 4.02593 17.4165 3.75513L11.6998 0.455531C10.6482 -0.151844 9.3523 -0.151844 8.30062 0.455531L2.58389 3.75513C2.17125 3.99356 1.81342 4.3162 1.53369 4.70208L9.55572 9.7527C9.94312 9.99552 10.4353 9.99552 10.8226 9.75267ZM8.66798 4.47227C8.66774 3.73651 9.26403 3.13985 9.99983 3.13961C10.7356 3.13937 11.3323 3.73566 11.3325 4.47146C11.3327 5.20726 10.7364 5.80389 10.0006 5.80412C10.0005 5.80412 10.0004 5.80412 10.0002 5.80412C9.26461 5.80409 8.66818 5.20787 8.66798 4.47227Z'
								fill='white'
							/>
							<path
								d='M9.92459 10.4188C9.69765 10.3839 9.48028 10.303 9.28582 10.1809L1.26747 5.13232C1.01549 5.61651 0.88389 6.15427 0.883789 6.70007V13.3013C0.884093 14.5157 1.53209 15.6378 2.58378 16.245L8.3005 19.5454C8.7951 19.8312 9.35385 19.9877 9.92499 20.0001C9.92499 20.0001 9.92499 19.998 9.92499 19.9968L9.92459 10.4188ZM2.95154 15.0866C2.41848 14.6939 2.00013 13.8172 2.00013 13.1221C2.00013 12.427 2.42054 12.1425 2.9536 12.5C3.50298 12.8674 3.96095 13.7678 3.96095 14.5C3.96095 15.2323 3.50092 15.4927 2.95154 15.0866ZM7.03807 13.149C6.50501 12.7548 6.08459 11.8797 6.08459 11.1845C6.08459 10.4894 6.50501 10.2049 7.03807 10.5625C7.58745 10.9299 8.04501 11.8302 8.04501 12.5646C8.04501 13.2988 7.58745 13.5552 7.03807 13.149Z'
								fill='white'
							/>
							<path
								d='M18.8164 5.30615L11.0923 10.1808C10.8913 10.3073 10.6658 10.3898 10.4307 10.4229V19.9739C10.8779 19.9169 11.3093 19.7713 11.6997 19.5457L17.4164 16.2449C18.4682 15.6376 19.1162 14.5154 19.1164 13.3008V6.70002C19.1162 6.21938 19.014 5.74428 18.8164 5.30615ZM12.6262 18.0298C12.0931 18.3857 11.6727 18.1029 11.6727 17.4077C11.6727 16.7126 12.0931 15.8375 12.6262 15.4433C13.1755 15.0351 13.6331 15.2935 13.6331 16.0278C13.6331 16.7621 13.1756 17.6629 12.6262 18.0298ZM12.6262 13.1874C12.0931 13.5433 11.6727 13.2604 11.6727 12.5653C11.6727 11.8702 12.0931 10.9951 12.6262 10.6008C13.1755 10.1943 13.6327 10.451 13.6327 11.1836C13.6327 11.9163 13.1756 12.8204 12.6262 13.1874ZM17.096 15.1376C16.5629 15.4935 16.1425 15.211 16.1425 14.5155C16.1425 13.82 16.5629 12.9453 17.096 12.551C17.6453 12.1449 18.1029 12.4012 18.1029 13.1355C18.1029 13.8698 17.6453 14.7706 17.096 15.1376ZM17.096 10.2951C16.5629 10.6531 16.1425 10.3674 16.1425 9.67349C16.1425 8.9796 16.5629 8.10328 17.096 7.70899C17.6453 7.30084 18.1029 7.55961 18.1029 8.29348C18.1029 9.02735 17.6453 9.92817 17.096 10.2951Z'
								fill='white'
							/>
						</g>
						<defs>
							<clipPath id='clip0_1_27356'>
								<rect width='20' height='20' fill='white' />
							</clipPath>
						</defs>
					</svg>
				</button>
			</div>
			<>
				<ul className='hidden sm:flex flex-wrap gap-1 sm:gap-3'>
					{navItems.map(item => {
						return (
							<li
								className={`${
									activeItem.title === item.title
										? 'bg-gray-800 flex items-center gap-2 text-lg shadow-md px-5 py-2 rounded-[12px] cursor-pointer'
										: 'flex items-center gap-2 text-lg px-5 py-2 rounded-[12px] bg-transparent cursor-pointer hover:bg-gray-800'
								}`}
								onClick={() => setActiveItem(item.title)}
								key={item.title}
							>
								<img src={item.img} alt={item.title} />
								<span>{item.title}</span>
							</li>
						);
					})}
				</ul>
				<div
					className='flex items-center justify-between cursor-pointer sm:hidden relative w-full py-[14px]  px-[18px] rounded-[12px] border border-[#373F4A] bg-[#252B34] text-white'
					onClick={() => setShowNavModal(!showNavModal)}
				>
					<div className='flex items-center gap-3'>
						<img src={activeItem.img} width={24} height={24} />
						<p>{activeItem.title}</p>
					</div>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='9'
						height='7'
						viewBox='0 0 7 4'
						fill='none'
						style={{
							transform: showNavModal ? 'rotate(180deg)' : 'rotate(0deg)',
						}}
					>
						<path
							d='M0.289025 1.4894L2.81392 3.74528C2.90411 3.82603 3.01124 3.89009 3.12917 3.93379C3.2471 3.9775 3.37353 4 3.5012 4C3.62888 4 3.7553 3.9775 3.87323 3.93379C3.99117 3.89009 4.09829 3.82603 4.18848 3.74528L6.71338 1.4894C7.32754 0.940675 6.88885 -7.77959e-07 6.02122 -7.40033e-07L0.971429 -5.193e-07C0.1038 -4.81374e-07 -0.325139 0.940675 0.289025 1.4894Z'
							fill='#FF614C'
						/>
					</svg>
				</div>
				{showNavModal && (
					<Overlay onClose={handleCloseModal}>
						<NavModal
							activeItem={activeItem}
							setActiveItem={setActiveItem}
							closeModal={handleCloseModal}
							navItems={navItems}
						/>
					</Overlay>
				)}
			</>
		</div>
	);
};

export default MainNav;
