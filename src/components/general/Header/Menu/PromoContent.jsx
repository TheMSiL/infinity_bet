import { useState } from 'react';
import promo_img from '../../../../assets/promo_img.png';
import Overlay from '../../Overlay';
import PromoModal from './PromoModal';

const PromoContent = ({ setShowMenuModal }) => {
	const [promo, setPromo] = useState('');
	const [promoStatus, setPromoStatus] = useState(null);
	const [showPromoModal, setShowPromoModal] = useState(false);

	const handlePromoSubmit = () => {
		if (promo === '123123') {
			setPromoStatus(true);
			setShowPromoModal(true);
		} else {
			setPromoStatus(false);
		}
	};

	return (
		<>
			<div className='grid promo_height 480:h-full overflow-auto'>
				<h4 className='text-xl font-semibold mb-5'>Промокод</h4>
				<img
					className='w-full block mb-5'
					src={promo_img}
					alt='Промо изображение'
				/>
				<div>
					<label className='text-[#94A0B1] block font-medium mb-3'>
						Введите промокод
					</label>
					<input
						className='block w-full rounded-xl bg-[#353C47] h-10 mb-8 p-3'
						type='text'
						value={promo}
						onChange={e => setPromo(e.target.value)}
					/>
				</div>
				<button
					className='rounded-xl h-10 bg-[#25CF30] hover:scale-95 green_shadow w-full font-bold flex items-center justify-center'
					onClick={handlePromoSubmit}
				>
					Подтвердить
				</button>
			</div>
			{showPromoModal && (
				<Overlay onClose={() => { setShowPromoModal(!showPromoModal); setPromoStatus(null)}}>
					<PromoModal setShowPromoModal={setShowPromoModal} />
				</Overlay>
			)}
		</>
	);
};

export default PromoContent;
