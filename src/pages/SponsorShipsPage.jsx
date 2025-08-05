import { useState } from 'react';
import HaveQuestions from '../components/general/HaveQuestion';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import SponsorshipNav from '../components/SponsorshipPage/SponsorshipNav';
import useAppContext from '../hooks/useAppContext';
import SponsorshipContext from '../components/SponsorshipPage/SponsorshipContext';

const SponsorShipsPage = () => {
	const { isAsideOpen } = useAppContext();
	const [activeNav, setActiveNav] = useState('UFC');

	return (
		<div
			className={`main_home flex flex-col justify-between h-full ${
				isAsideOpen
					? 'md:max-w-[calc(100%-355px)] max-w-full'
					: 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<div className='p-[30px] mt-[30px] mb-5 font-poppins rounded-2xl sponsorships_blue flex flex-col items-center gap-4'>
				<h3 className='2xl:text-[26px] text-2xl font-semibold'>Sponsorships</h3>
				<p className='font-medium xl:text-base 480:text-sm text-xs max-w-[710px] text-center'>
					Demotopg.com values your right to privacy of your data, security of
					your funds and transparency of the gaming process. That is why we have
					all the necessary licences as a sign of quality.
				</p>
			</div>
			<SponsorshipNav activeNav={activeNav} setActiveNav={setActiveNav} />
			<SponsorshipContext activeNav={activeNav} />
			<HaveQuestions />
			<FooterBlock />
		</div>
	);
};

export default SponsorShipsPage;
