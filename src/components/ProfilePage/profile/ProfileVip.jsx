import { NavLink } from 'react-router-dom';
import bronze from '../../../assets/bronze.svg';

const ProfileVip = () => {
	return (
		<div className='sm:p-[30px] p-[20px] bg-[#27313D] rounded-2xl border border-transparent hover:border-[#FF614c]'>
			<div className='flex items-center justify-between mb-6'>
				<h4 className='2xl:text-xl text-lg font-semibold text-white'>
					VIP Status
				</h4>
				<NavLink
					className='group flex items-center gap-3 text-[#98ACC5] font-semibold text-base 2xl:text-lg hover:text-white'
					to='/VIP'
				>
					<span>VIP Club</span>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='6'
						height='8'
						viewBox='0 0 6 8'
						fill='none'
						className='group-hover:fill-white fill-[#98ACC5]'
					>
						<path d='M2.2341 7.66969L5.61792 4.78409C5.73904 4.68102 5.83513 4.55859 5.90069 4.42381C5.96625 4.28903 6 4.14454 6 3.99863C6 3.85271 5.96625 3.70823 5.90069 3.57345C5.83513 3.43867 5.73904 3.31624 5.61792 3.21316L2.23411 0.327567C1.41101 -0.374336 6.88277e-07 0.127023 6.01591e-07 1.1186L9.70572e-08 6.88979C1.03709e-08 7.88137 1.41101 8.37159 2.2341 7.66969Z' />
					</svg>
				</NavLink>
			</div>
			<div className='flex items-center gap-3 font-semibold 2xl:text-lg text-base mb-3'>
				<img src={bronze} />
				<span>Bronze</span>
			</div>
			<div className='mb-3 w-full h-3 rounded-2xl bg-[#313E4D]'>
				<span className='block w-[35%] h-3 bg-[#25CF30] rounded-2xl'></span>
			</div>
			<div className='flex xl:flex-row gap-4 flex-col xl:items-center justify-between text-[#98ACC5] font-medium'>
				<div className='flex items-center gap-1'>
					<span className='font-semibold text-white'>600 XP</span>
					<p>to next level</p>
				</div>
				<div className='flex items-center gap-1'>
					<p>Next level bonus</p>
					<span className='font-semibold text-white'>$50</span>
				</div>
			</div>
		</div>
	);
};

export default ProfileVip;
