const NavModal = ({ activeItem, setActiveItem, closeModal, navItems }) => {
	return (
		<div className='rounded-xl bg-[#2a313b] w-full sm:w-[430px] p-4 relative lang_modal'>
			<div className='flex items-center justify-center'>
				<h2 className='font-semibold text-lg'>Categories</h2>
				<svg
					onClick={closeModal}
					className='absolute top-4 right-4 cursor-pointer'
					width='22'
					height='23'
					viewBox='0 0 22 23'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<g id='Arrow - Right 4'>
						<path
							id='Vector'
							d='M5.5 6L16.5 17'
							stroke='#5f6b7a'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						></path>
						<path
							id='Vector_2'
							d='M16.5 6L5.5 17'
							stroke='#5f6b7a'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						></path>
					</g>
				</svg>
			</div>
			<span className='block h-[1px] my-3 w-full bg-[#3b4450]'></span>
			<div className='grid 480:grid-cols-2 gap-y-3 gap-x-3 sm:gap-x-14'>
				{navItems.map(item => {
					const isActive = activeItem && activeItem.title === item.title;
					return (
						<div
							className={`flex items-center justify-items-center gap-2 rounded-xl p-2 cursor-pointer ${
								isActive
									? 'bg-gray-600 text-white'
									: 'bg-transparent hover:bg-[#3b4450]'
							}`}
							onClick={() => {
								setActiveItem(item);
								closeModal();
							}}
							key={item.title}
						>
							<img className='w-[30px]' src={item.img} />
							<p className='font-semibold 480:text-lg'>{item.title}</p>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default NavModal;
