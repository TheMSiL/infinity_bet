import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { profile_nav } from '../../data';

const ProfileNavSelect = ({ activeNav }) => {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef(null);

	const activeItem = profile_nav.find(
		item => item.title.toLowerCase() === activeNav
	);

	useEffect(() => {
		const handleClickOutside = event => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<div
			className='relative my-6 font-poppins md:hidden block'
			ref={dropdownRef}
		>
			{/* Trigger button */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className='w-full flex items-center justify-between bg-[#25CF30] text-white rounded-2xl px-4 py-3 font-semibold text-base'
			>
				<div className='flex items-center gap-[10px]'>
					{activeItem && (
						<>
							<span
								className='flex-shrink-0 w-[18px] h-[18px]'
								dangerouslySetInnerHTML={{
									__html: activeItem.img.replace(/#97ACC5/g, 'white'),
								}}
							/>
							<span>{activeItem.title}</span>
						</>
					)}
				</div>
				<ChevronDown
					className={`transform transition-transform duration-200 ${
						isOpen ? 'rotate-180' : ''
					}`}
					size={20}
				/>
			</button>

			{/* Dropdown menu */}
			{isOpen && (
				<ul className='absolute z-50 w-full mt-2 bg-[#1e242D] rounded-2xl overflow-hidden shadow-lg'>
					{profile_nav.map(item => {
						const isItemActive = activeNav === item.title.toLowerCase();

						return (
							<li key={item.title}>
								<NavLink
									to={`/profile/${item.title.toLowerCase()}`}
									className={({ isActive }) => `
                    group flex items-center gap-[10px] transition-none px-4 py-3 hover:bg-[#25CF30] 
                    ${
											isActive
												? 'bg-[#25CF30] text-white'
												: 'text-[#97ACC5] hover:text-white'
										}
                  `}
									onClick={() => setIsOpen(false)}
								>
									<span
										className='flex-shrink-0 w-[20px] h-[20px] nav_svg group-hover:hidden'
										dangerouslySetInnerHTML={{
											__html: item.img.replace(
												/#97ACC5/g,
												isItemActive ? 'white' : '#97ACC5'
											),
										}}
									/>
									<span
										className='flex-shrink-0 w-[20px] h-[20px] nav_svg hidden group-hover:block'
										dangerouslySetInnerHTML={{
											__html: item.img.replace(/#97ACC5/g, 'white'),
										}}
									/>
									<span className='font-semibold'>{item.title}</span>
								</NavLink>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
};

export default ProfileNavSelect;
