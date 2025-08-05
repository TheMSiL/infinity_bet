import { useEffect, useState } from 'react';
import menu from '../../../../assets/menu_logo.png';
import Overlay from '../../Overlay';
import MenuModal from './MenuModal';

const HeaderMenu = () => {
	const [showMenuModal, setShowMenuModal] = useState(false);

	const handleCloseModal = () => {
		setShowMenuModal(false);
	};

	useEffect(() => {
		if (showMenuModal) {
			document.body.style.overflow = 'hidden';

			const wrapper = document.querySelector('.wrapper');
			if (wrapper) wrapper.style.overflow = 'hidden';

			const content = document.querySelector('.content');
			if (content) content.style.overflow = 'hidden';

			const general = document.querySelector('.general');
			if (general) general.style.overflow = 'hidden';

			const content_pay = document.querySelector('.content_pay');
			if (content_pay) content_pay.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'auto';
			const content = document.querySelector('.content');
			if (content) content.style.overflow = 'auto';

			const general = document.querySelector('.general');
			if (general) general.style.overflow = 'auto';

			const content_pay = document.querySelector('.content_pay');
			if (content_pay) content_pay.style.overflow = 'auto';
		}
	}, [showMenuModal]);

	return (
		<>
			<button
				onClick={() => setShowMenuModal(!showMenuModal)}
				className={`cursor-pointer hover:scale-95 header_menu ${
					showMenuModal ? 'z-[1000]' : ''
				}`}
			>
				<img src={menu} alt='menu' />
			</button>
			{showMenuModal && (
				<Overlay type={'menu'} onClose={handleCloseModal}>
					<MenuModal setShowMenuModal={setShowMenuModal} />
				</Overlay>
			)}
		</>
	);
};

export default HeaderMenu;
