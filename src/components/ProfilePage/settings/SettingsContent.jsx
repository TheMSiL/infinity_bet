import { NavLink } from 'react-router-dom';
import bronze from '../../../assets/bronze.svg';
import SettingsPassword from './SettingsPassword';
import SettingsPersonalDate from './SettingsPersonalDate';

const SettingsContent = () => {
	return (
		<div className='grid lg:grid-cols-2 2xl:grid-cols-3 gap-4'>
			<SettingsPersonalDate />
			<SettingsPassword />
			<div className='grid 2xl:grid-cols-1 lg:col-span-2 2xl:col-span-1 lg:grid-cols-2 gap-4 w-full'>
				<div className='xl:p-[30px] p-5 rounded-2xl bg-[#27313D]'>
					<h3 className='lg:text-2xl text-xl mb-8 font-semibold'>
						Verification status
					</h3>
					<p className='font-semibold mb-8 text-[#FF614C]'>Unverified</p>
					<NavLink
						className='red_button w-full p-[15px] text-center font-semibold'
						to='/profile/verification'
					>
						Verification Center
					</NavLink>
				</div>
				<div className='xl:p-[30px] p-5 rounded-2xl bg-[#27313D]'>
					<h3 className='lg:text-2xl text-xl mb-6 font-semibold'>
						VIP Club status
					</h3>
					<div className='flex items-center gap-3 font-semibold 2xl:text-lg text-base mb-8'>
						<img src={bronze} />
						<span>Bronze</span>
					</div>
					<NavLink
						className='red_button w-full p-[15px] text-center font-semibold'
						to='/VIP'
					>
						VIP Club
					</NavLink>
				</div>
			</div>
		</div>
	);
};

export default SettingsContent;
