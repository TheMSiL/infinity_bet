import { sponsorship_nav } from '../../data';

const SponsorshipNav = ({ activeNav, setActiveNav }) => {
	return (
		<nav className='mb-5 font-poppins'>
			<ul className='grid grid-cols-3 sm:grid-cols-5 md:grid-cols-3 lg:grid-cols-5 gap-1 p-1 rounded-2xl bg-[#1e242D]'>
				{sponsorship_nav.map(item => {
					const isActive = activeNav === item.title;
					const svgColor = isActive ? 'white' : '#97ACC5';
					const modifiedSvg = item.img.replace(/#97ACC5/g, svgColor);
					const hoverSvg = item.img.replace(/#97ACC5/g, 'white');

					return (
						<li
							key={item.title}
							onClick={() => setActiveNav(item.title)}
							className={`group flex items-center justify-center rounded-2xl py-2 2xl:py-4 cursor-pointer px-8 2xl:px-10 gap-[10px] 
								${
									isActive
										? 'bg-[#25CF30] text-white'
										: 'hover:bg-[#25CF30] text-[#97ACC5] hover:text-white'
								}`}
						>
							<span
								className='flex-shrink-0 nav_svg group-hover:hidden'
								dangerouslySetInnerHTML={{ __html: modifiedSvg }}
							/>
							<span
								className='flex-shrink-0 nav_svg hidden group-hover:block'
								dangerouslySetInnerHTML={{ __html: hoverSvg }}
							/>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};

export default SponsorshipNav;
