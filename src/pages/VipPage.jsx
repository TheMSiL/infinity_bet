import VIPHeader from '../components/vipPage/VIPheader';
import useAppContext from '../hooks/useAppContext';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import HaveQuestion from '../components/general/HaveQuestion';
import VipStatus from '../components/vipPage/VipStatus';

const VipPage = () => {
	const { isAsideOpen } = useAppContext();
	return (
		<div
			className={`main_home flex flex-col justify-between h-full ${
				isAsideOpen
					? 'md:max-w-[calc(100%-355px)] max-w-full'
					: 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<VIPHeader />
			<VipStatus />
			<HaveQuestion />
			<FooterBlock />
		</div>
	);
};

export default VipPage;
