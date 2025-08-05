import { useState } from 'react';
import no_bonus from '../../../../assets/bonus/no_bonus.png';
import { bonus_items } from '../../../../data';
import { NavLink } from 'react-router-dom';

const BonusContent = () => {
	const [activeBonus, setActiveBonus] = useState(null);
	return (
		<>
			{bonus_items.length ? (
				<>
					{' '}
					<h4 className='text-xl font-semibold mb-5'>Бонусы</h4>
					<ul className='bonuses_height grid gap-5 pb-5 overflow-auto'>
						{bonus_items.map(bonus => {
							const isActive = activeBonus === bonus.key;
							return (
								<li className=' relative' key={bonus.key}>
									<img
										src={bonus.img}
										className='mb-3 max-h-[392px] w-full'
									/>
									<div className='flex items-center gap-3'>
										<NavLink to='/deposit' className='rounded-xl h-10 bg-[#25CF30] hover:scale-95 green_shadow w-full font-bold flex items-center justify-center'>
											To cashier
										</NavLink>
										{isActive && (
											<ul className='bg-[#2E3A49] bonus_item_reverse grid gap-3 px-6 py-5 w-full rounded-xl overflow-scroll absolute top-0'>
												{bonus.bonus_info.map(item => {
													return (
														<li
															key={item.title}
															className='flex flex-col text-white font-semibold'
														>
															<span className='text-[#94A0B1] sm:text-base text-sm font-normal'>
																{item.title}
															</span>
															<p>{item.text}</p>
														</li>
													);
												})}
											</ul>
										)}
										{!isActive ? (
											<svg
												xmlns='http://www.w3.org/2000/svg'
												width='40'
												height='40'
												viewBox='0 0 40 40'
												fill='none'
												className='cursor-pointer'
												onClick={() => setActiveBonus(bonus.key)}
											>
												<rect width='40' height='40' rx='12' fill='#232931' />
												<path
													fillRule='evenodd'
													clipRule='evenodd'
													d='M20 28C15.5816 28 12 24.4184 12 20C12 15.5816 15.5816 12 20 12C24.4184 12 28 15.5816 28 20C28 24.4184 24.4184 28 20 28ZM19.4 18.4V24H20.6V18.4H19.4ZM20 17.6C20.2122 17.6 20.4157 17.5157 20.5657 17.3657C20.7157 17.2157 20.8 17.0122 20.8 16.8C20.8 16.5878 20.7157 16.3843 20.5657 16.2343C20.4157 16.0843 20.2122 16 20 16C19.7878 16 19.5843 16.0843 19.4343 16.2343C19.2843 16.3843 19.2 16.5878 19.2 16.8C19.2 17.0122 19.2843 17.2157 19.4343 17.3657C19.5843 17.5157 19.7878 17.6 20 17.6Z'
													fill='#8793A5'
												/>
											</svg>
										) : (
											<svg
												xmlns='http://www.w3.org/2000/svg'
												width='40'
												height='40'
												viewBox='0 0 40 40'
												fill='none'
												className='cursor-pointer'
												onClick={() => setActiveBonus(null)}
											>
												<rect width='40' height='40' rx='12' fill='#232931' />
												<path
													d='M14.3031 15.3033C14.6546 14.9518 15.2245 14.9518 15.5759 15.3033L24.9097 24.6371C25.2612 24.9886 25.2612 25.5584 24.9097 25.9099C24.5583 26.2614 23.9884 26.2614 23.637 25.9099L14.3031 16.5761C13.9517 16.2246 13.9517 15.6548 14.3031 15.3033Z'
													fill='#8793A5'
												/>
												<path
													d='M14.3031 25.9099C13.9517 25.5584 13.9517 24.9886 14.3031 24.6371L23.637 15.3033C23.9884 14.9518 24.5583 14.9518 24.9097 15.3033C25.2612 15.6548 25.2612 16.2246 24.9097 16.5761L15.5759 25.9099C15.2245 26.2614 14.6546 26.2614 14.3031 25.9099Z'
													fill='#8793A5'
												/>
											</svg>
										)}
									</div>
								</li>
							);
						})}
					</ul>
				</>
			) : (
				<div className='mt-[132px] gap-4 flex flex-col items-center justify-center'>
					<img src={no_bonus} />
					<p className='text-xl font-semibold'>No bonuses</p>
				</div>
			)}
		</>
	);
};

export default BonusContent;
