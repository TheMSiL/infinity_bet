import { NavLink } from 'react-router-dom';
import { profile_nav } from '../../data';

const ProfileNav = ({ activeNav }) => {
	return (
		<nav className='mt-12 mb-6 font-poppins md:block hidden'>
			<ul className='grid xl:grid-cols-7 md:grid-cols-3 lg:grid-cols-4 gap-1 p-1 rounded-2xl bg-[#1e242D]'>
				{profile_nav.map(item => {
					const isActive = activeNav === item.title.toLowerCase();
					const svgColor = isActive ? 'white' : '#97ACC5';
					const modifiedSvg = item.img.replace(/#97ACC5/g, svgColor);
					const hoverSvg = item.img.replace(/#97ACC5/g, 'white');

					return (
						<NavLink
							to={`/profile/${item.title.toLowerCase()}`}
							key={item.title}
							className={`group flex items-center justify-center rounded-2xl py-2 2xl:py-4 cursor-pointer px-2 2xl:px-10 gap-[10px] 
								${
									isActive
										? 'bg-[#25CF30] text-white 2xl:text-base text-sm'
										: 'hover:bg-[#25CF30] text-[#97ACC5] hover:text-white 2xl:text-base text-sm'
								}`}
						>
							<span
								className='flex-shrink-0 xl:w-6 2xl:h-6 w-[18px] h-[18px] nav_svg group-hover:hidden'
								dangerouslySetInnerHTML={{ __html: modifiedSvg }}
							/>
							<span
								className='flex-shrink-0 xl:w-6 2xl:h-6 w-5 h-5 nav_svg hidden group-hover:block'
								dangerouslySetInnerHTML={{ __html: hoverSvg }}
							/>
							<span className='font-semibold transition-none'>
								{item.title}
							</span>
						</NavLink>
					);
				})}
			</ul>
		</nav>
	);
};

export default ProfileNav;
