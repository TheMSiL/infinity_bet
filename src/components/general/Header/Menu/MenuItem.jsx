const MenuItem = ({ item, currency, handleMenuItemClick }) => {
	return (
		<li
			className='cursor-pointer py-3 border-b border-b-[#434E5F] flex items-center justify-between'
			onClick={() => handleMenuItemClick(item)}
		>
			<div className='flex items-center gap-3'>
				<img src={item.img} />
				<p className='font-medium'>{item.title}</p>
			</div>
			<div className='flex items-center gap-4'>
				{item.span && <span className='font-bold'>{currency}</span>}
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='4'
					height='7'
					viewBox='0 0 4 7'
					fill='none'
				>
					<path
						d='M1.4894 6.71097L3.74528 4.18608C3.82603 4.09589 3.89009 3.98876 3.93379 3.87083C3.9775 3.7529 4 3.62647 4 3.4988C4 3.37112 3.9775 3.2447 3.93379 3.12677C3.89009 3.00883 3.82603 2.90171 3.74528 2.81152L1.4894 0.286621C0.940676 -0.327543 1.25406e-07 0.111146 4.9555e-08 0.978775L-3.91912e-07 6.02857C-4.67763e-07 6.8962 0.940675 7.32514 1.4894 6.71097Z'
						fill='#FF614C'
					/>
				</svg>
			</div>
		</li>
	);
};

export default MenuItem;
