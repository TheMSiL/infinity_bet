import SponsorshipAFA from './SponsorshipAFA';
import SponsorshipBitget from './SponsorshipBitget';
import SponsorshipBlockchain from './SponsorshipBlockchain';
import SponsorshipRedbull from './SponsorshipRedbull';
import SponsorshipUFC from './SponsorshipUFC';

const SponsorshipContext = ({ activeNav }) => {
	return (
		<div className='bg-[#212A35] mb-8 rounded-2xl p-5 xl:p-[30px]'>
			{activeNav === 'UFC' && <SponsorshipUFC />}
			{activeNav === 'AFA' && <SponsorshipAFA />}
			{activeNav === 'Blockchain' && <SponsorshipBlockchain />}
			{activeNav === 'RedBull' && <SponsorshipRedbull />}
			{activeNav === 'Bitget' && <SponsorshipBitget />}
		</div>
	);
};

export default SponsorshipContext;
