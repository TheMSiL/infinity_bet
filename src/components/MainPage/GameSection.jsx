import { useState, useEffect } from 'react';
import cards from '../../assets/main_nav/cards.svg';
import recently from '../../assets/main_nav/recently.svg';
import rocket from '../../assets/main_nav/rocket.svg';
import GameCard from '../general/GameCard';

const GameSection = ({ gameSection, games }) => {
	const [showAll, setShowAll] = useState(false);
	const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
	const [activeCard, setActiveCard] = useState(null);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth <= 640);
		};

		window.addEventListener('resize', handleResize);

		// Убираем слушатель при размонтировании компонента
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	let icon;
	let title;

	switch (gameSection) {
		case 'popular':
			icon = cards;
			title = 'Popular';
			break;
		case 'play_now':
			icon = rocket;
			title = 'Playing Now';
			break;
		case 'recent':
			icon = recently;
			title = 'Last played';
			break;
		default:
			icon = null;
			title = 'Unknown Section';
	}

	const filteredGames = games.filter(game =>
		game.gameSection.includes(gameSection)
	);

	return (
		<div>
			<div className='flex items-center justify-between mb-5'>
				<div className='flex items-center gap-3'>
					<img src={icon} alt={`${title} icon`} />
					<h4 className='text-xl font-bold'>{title}</h4>
				</div>

				{filteredGames.length > 12 && (
					<p
						onClick={() => setShowAll(!showAll)}
						className='font-medium text-[#e6e4e4] cursor-pointer hover:text-white'
					>
						{showAll ? 'Show less' : `Show all (${filteredGames.length})`}
					</p>
				)}
			</div>

			<div
				className={`games_items ${showAll ? 'max-h-full' : 'max-h-[350px]'}`}
			>
				{filteredGames.map(game => (
					<GameCard
						activeCard={activeCard}
						setActiveCard={setActiveCard}
						game={game}
						key={game.title}
					/>
				))}
			</div>

			{filteredGames.length > 12 && (
				<button
					className='show_more-games bg-gray-700'
					onClick={() => setShowAll(!showAll)}
					style={
						showAll && isMobile ? { display: 'none' } : { display: 'flex' }
					}
				>
					<svg
						width='24'
						height='25'
						viewBox='0 0 24 25'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<g id='Refresh-3 1'>
							<path
								id='Vector'
								d='M11.015 4.47461L11.008 4.48075M7.32112 5.97144L7.31409 5.97846M4.88366 9.11468L4.87664 9.12083M4.33514 13.0481L4.32812 13.0551M5.83155 16.7424L5.82453 16.7486'
								stroke='white'
								strokeWidth='1.5'
								strokeLinecap='round'
								strokeLinejoin='round'
							></path>
							<path
								id='Vector_2'
								d='M19.5489 4.76172L15.0625 4.82315L15.1231 9.28498'
								stroke='white'
								strokeWidth='1.5'
								strokeLinecap='round'
								strokeLinejoin='round'
							></path>
							<path
								id='Vector_3'
								d='M15.0567 5.08984C18.8655 6.74855 20.6734 11.163 19.0937 15.0333C17.4964 18.9738 13.0031 20.8694 9.0625 19.2635'
								stroke='white'
								strokeWidth='1.5'
								strokeLinecap='round'
								strokeLinejoin='round'
							></path>
						</g>
					</svg>
					<span>{showAll ? 'Show less' : `Show more`}</span>
				</button>
			)}
		</div>
	);
};

export default GameSection;
