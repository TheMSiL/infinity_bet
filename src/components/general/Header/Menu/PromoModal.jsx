import { NavLink } from 'react-router-dom';
import promo_bg from '../../../../assets/promo_bg.png';

const PromoModal = ({ setShowPromoModal }) => {
	return (
		<div className='relative bg-[#3A4351] promoModal overflow-auto rounded-xl 480:w-[430px] w-full lang_modal'>
			<svg
				xmlns='http://www.w3.org/2000/svg'
				width='13'
				height='13'
				viewBox='0 0 13 13'
				fill='none'
				className='absolute top-3 right-3 cursor-pointer z-10'
				onClick={() => setShowPromoModal(false)}
			>
				<path
					d='M1.1967 1.19673C1.54817 0.845262 2.11802 0.845262 2.46949 1.19673L11.8033 10.5305C12.1548 10.882 12.1548 11.4519 11.8033 11.8033C11.4518 12.1548 10.882 12.1548 10.5305 11.8033L1.1967 2.46953C0.845227 2.11805 0.845227 1.54821 1.1967 1.19673Z'
					fill='#8793A5'
				/>
				<path
					d='M1.1967 11.8033C0.845227 11.4519 0.845228 10.882 1.1967 10.5305L10.5305 1.19673C10.882 0.845262 11.4518 0.845262 11.8033 1.19673C12.1548 1.54821 12.1548 2.11805 11.8033 2.46953L2.46949 11.8033C2.11802 12.1548 1.54817 12.1548 1.1967 11.8033Z'
					fill='#8793A5'
				/>
			</svg>
			<div className='relative'>
				<img
					className='num_bg relative block 480:w-[430px] mb-5 mx-auto'
					src={promo_bg}
				/>
				<span className='absolute promo_sum top-[110px] left-[33%] 480:left-[35%] 480:top-[140px]'>
					$1000
				</span>
			</div>
			<div className='px-5 480:pb-7 pb-10 text-center'>
				<h4 className='text-lg font-bold mb-3'>Congratulations!</h4>
				<p className='text-medium mb-4'>
					Your reward has been successfully received
				</p>
				<NavLink
					to='/'
					className='rounded-xl h-10 bg-[#25CF30] hover:scale-95 green_shadow w-full font-bold flex items-center justify-center'
				>
					Play Now
				</NavLink>
			</div>
		</div>
	);
};

export default PromoModal;
