import GameCard from '../components/general/GameCard';
import { games } from '../data';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { useRef, useState } from 'react';

const GamesPage = () => {
	const [activeCard, setActiveCard] = useState(null);
	const contentRef = useRef(null);

	return (
		<div className='content' ref={contentRef}>
			<div className='content_container'>
				<ScrollToTopButton scrollRef={contentRef} />
				<div className='flex 480:items-center 480:flex-row flex-col gap-5 justify-between mb-8'>
					<div className='flex items-center flex-shrink-0 gap-4'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='18'
							height='19'
							viewBox='0 0 18 19'
							fill='none'
						>
							<path
								fillRule='evenodd'
								clipRule='evenodd'
								d='M3.96574 3.59396C3.8451 3.81587 3.69276 4.02233 3.50903 4.20604C3.31637 4.39843 3.09803 4.5554 2.86394 4.67926C2.5842 4.8273 2.80533 5.14441 2.80533 5.14441C3.09165 5.57999 3.35272 6.01761 3.56858 6.39885L2.11942 7.84666H0.712574C0.442009 7.84666 0.222679 8.06615 0.222679 8.33675C0.222679 8.60722 0.442009 8.82672 0.712574 8.82672H2.32201C2.45226 8.82672 2.57675 8.77511 2.66862 8.68332L7.96448 3.39351C8.05646 3.30153 8.10807 3.17674 8.10807 3.04687V1.4298C8.10807 1.15908 7.88868 0.940023 7.61805 0.940023C7.34718 0.940023 7.12779 1.15902 7.12779 1.4298V2.84375L5.6844 4.28512C5.29481 4.05521 4.84194 3.77332 4.39323 3.46334C4.39317 3.46346 4.13613 3.2805 3.96574 3.59396ZM1.64956 3.99542C1.2088 3.99542 0.794574 3.82399 0.482699 3.51265C0.171382 3.20161 0 2.78787 0 2.34802C0 1.90786 0.171444 1.49449 0.482699 1.18352C0.794512 0.872419 1.2088 0.700808 1.64956 0.700684C2.09008 0.700684 2.50437 0.872482 2.81593 1.18352C3.1275 1.49455 3.29913 1.90804 3.29913 2.34802C3.29913 2.78793 3.12744 3.20167 2.81593 3.51265C2.50443 3.82399 2.09008 3.99542 1.64956 3.99542ZM6.26287 7.39317C6.04565 7.17616 5.69023 7.17616 5.47301 7.3931L4.92655 7.93895C4.70933 8.1559 4.70933 8.51097 4.92655 8.72792L14.255 18.0455C14.4722 18.2624 14.9001 18.4627 15.2058 18.4905L17.4923 18.6984C17.7981 18.7262 18.0255 18.4988 17.9977 18.193L17.7902 15.9112C17.7624 15.6055 17.5619 15.1778 17.3447 14.9608L8.01571 5.64213C7.79849 5.42518 7.44307 5.42518 7.22585 5.64213L6.67864 6.18872C6.46142 6.40567 6.46142 6.76074 6.67864 6.97775L14.4892 14.7802C14.6042 14.8948 14.6043 15.0811 14.4894 15.1958C14.3747 15.3107 14.1883 15.3107 14.0732 15.1959L6.26287 7.39317Z'
								fill='#FF614C'
							/>
						</svg>
						<p className='text-xl font-bold'>Все игры</p>
					</div>
					<div className='relative flex items-center justify-between w-full'>
						<input
							className='max-w-[430px] w-full 480:ml-auto py-[14px] pr-[95px] pl-[18px] rounded-[12px] border border-[#373F4A] bg-[#252B34]'
							type='text'
							placeholder='Поиск по играм'
						/>
						<button className='absolute right-0 randomize_btn font-semibold hover:scale-95'>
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
				</div>
				<div className='games_items'>
					{games.map(game => {
						return (
							<GameCard
								game={game}
								setActiveCard={setActiveCard}
								activeCard={activeCard}
								key={game.title}
							/>
						);
					})}
				</div>
				<FooterBlock />
			</div>
		</div>
	);
};

export default GamesPage;
