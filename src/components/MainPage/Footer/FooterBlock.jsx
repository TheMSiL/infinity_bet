import logo from '../../../assets/logo.svg';
import FooterTop from './FooterTop';
import FooterLinks from './FooterLinks';
import FooterPartners from './FooterPartners';

const FooterBlock = ({ loc }) => {
	return (
		<footer className='mt-14'>
			<div className='flex items-center justify-center footer_logo relative mb-6'>
				<div className='px-[25px] relative z-10 bg-[#1a1f25]'>
					<img src={logo} alt='logo' />
				</div>
			</div>
			<FooterTop />
			<FooterLinks />
			<FooterPartners />
			<div className='flex items-center justify-center text-sm py-[18px]'>
				© 2024 Company name | All Rights Reserved.
			</div>
		</footer>
	);
};

export default FooterBlock;
