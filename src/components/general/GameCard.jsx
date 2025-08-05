import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import useAppContext from '../../hooks/useAppContext';

const GameCard = ({ game, loc, activeCard, setActiveCard }) => {
	const [inFavorites, setInFavorites] = useState(false);
	const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
	const { withdrawStatus } = useAppContext();

	const isActive = activeCard === game.title;

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth <= 640);
		};

		window.addEventListener('resize', handleResize);

		return () => window.removeEventListener('resize', handleResize);
	}, []);

	return (
		<>
			{withdrawStatus === 1 ? (
				<div className='relative rounded-xl'>
					<div className='absolute bg-[#232020d2] p-3 flex items-center justify-center flex-col gap-5 cursor-not-allowed z-10 h-[165px] w-full rounded-xl top-0 left-0'>
						<svg
							width='24'
							height='24'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<g>
								<g>
									<g>
										<path
											id='Vector'
											d='M10.6279 3.35309C11.9877 2.59902 13.7174 3.09447 14.4773 4.44209L21.746 17.0572C21.906 17.4338 21.976 17.7399 21.996 18.058C22.036 18.8012 21.776 19.5236 21.2661 20.0795C20.7562 20.6334 20.0663 20.9604 19.3164 21H4.6789C4.36896 20.9812 4.05901 20.9108 3.76906 20.8018C2.3193 20.2172 1.61942 18.5723 2.20932 17.1464L9.52809 4.43317C9.77804 3.98628 10.158 3.60082 10.6279 3.35309ZM11.9977 15.2726C11.5178 15.2726 11.1178 15.669 11.1178 16.1456C11.1178 16.6202 11.5178 17.0176 11.9977 17.0176C12.4776 17.0176 12.8675 16.6202 12.8675 16.1347C12.8675 15.66 12.4776 15.2726 11.9977 15.2726ZM11.9977 9.09039C11.5178 9.09039 11.1178 9.47585 11.1178 9.95248V12.7557C11.1178 13.2314 11.5178 13.6287 11.9977 13.6287C12.4776 13.6287 12.8675 13.2314 12.8675 12.7557V9.95248C12.8675 9.47585 12.4776 9.09039 11.9977 9.09039Z'
											fill='white'
										></path>
									</g>
								</g>
							</g>
						</svg>
						<p className='text-center font-medium'>
							Game not available in your region
						</p>
					</div>
					<div className='flex flex-col'>
						<img
							className='block rounded-xl cursor-pointer object-cover 640:w-[165px] h-[165px]'
							src={game.img}
							alt=''
						/>
						{loc === 'game_page' && (
							<p className='text-[#ACB0B6] font-semibold mt-1'>{game.title}</p>
						)}
					</div>
				</div>
			) : (
				<div className='relative rounded-xl game_card-cont sm:cursor-default cursor-pointer'>
					<div
						className='h-[165px] game_card'
						style={
							isMobile
								? isActive
									? { pointerEvents: 'all', opacity: '1' }
									: { pointerEvents: 'none', opacity: '0' }
								: undefined
						}
					>
						<div
							className='absolute z-10 overflow-hidden flex flex-col justify-between p-3 top-0 left-0 w-full rounded-xl h-[165px]'
							onClick={() => setActiveCard(isActive ? null : game.title)}
						>
							<p className='font-semibold max-w-[150px] truncate overflow-hidden whitespace-nowrap'>
								{game.title}
							</p>
							<NavLink
								to={`/games/${encodeURIComponent(game.title)}`}
								className='rounded-xl w-[75%] py-1 game_card-btn mx-auto bg-red-500 flex items-center justify-center'
							>
								Играть
							</NavLink>
							<div className='flex items-center justify-between'>
								<svg
									width='24'
									height='24'
									viewBox='0 0 24 24'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'
									className='cursor-pointer z-20'
									onClick={() => setInFavorites(!inFavorites)}
								>
									<g>
										<g>
											<g>
												<path
													d='M17.9189 14.32C17.6599 14.571 17.5409 14.934 17.5999 15.29L18.4889 20.21C18.5639 20.627 18.3879 21.049 18.0389 21.29C17.6969 21.54 17.2419 21.57 16.8689 21.37L12.4399 19.06C12.2859 18.978 12.1149 18.934 11.9399 18.929H11.6689C11.5749 18.943 11.4829 18.973 11.3989 19.019L6.96888 21.34C6.74988 21.45 6.50188 21.489 6.25888 21.45C5.66688 21.338 5.27188 20.774 5.36888 20.179L6.25888 15.259C6.31788 14.9 6.19888 14.535 5.93988 14.28L2.32888 10.78C2.02688 10.487 1.92188 10.047 2.05988 9.65C2.19388 9.254 2.53588 8.965 2.94888 8.9L7.91887 8.179C8.29687 8.14 8.62888 7.91 8.79887 7.57L10.9889 3.08C11.0409 2.98 11.1079 2.888 11.1889 2.81L11.2789 2.74C11.3259 2.688 11.3799 2.645 11.4399 2.61L11.5489 2.57L11.7189 2.5H12.1399C12.5159 2.539 12.8469 2.764 13.0199 3.1L15.2389 7.57C15.3989 7.897 15.7099 8.124 16.0689 8.179L21.0389 8.9C21.4589 8.96 21.8099 9.25 21.9489 9.65C22.0799 10.051 21.9669 10.491 21.6589 10.78L17.9189 14.32Z'
													fill={inFavorites ? '#fbcd37' : '#FFF'}
												/>
											</g>
										</g>
									</g>
								</svg>
							</div>
						</div>
					</div>
					<div className='flex flex-col'>
						<img
							className='block rounded-xl cursor-pointer object-cover 640:w-[165px] h-[165px]'
							src={game.img}
							loading='lazy'
							onClick={() => setActiveCard(isActive ? null : game.title)}
						/>

						{loc === 'game_page' && (
							<p className='text-[#ACB0B6] font-semibold mt-1'>{game.title}</p>
						)}
					</div>
				</div>
			)}
		</>
	);
};

export default GameCard;
