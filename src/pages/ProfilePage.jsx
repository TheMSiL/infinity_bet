import { useParams } from 'react-router-dom';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import ProfileNav from '../components/ProfilePage/ProfileNav';
import BonusesContent from '../components/ProfilePage/bonuses/BonusesContent';
import DepositContent from '../components/ProfilePage/deposit/DepositContent';
import HistoryContent from '../components/ProfilePage/history/HistoryContent';
import ProfileContent from '../components/ProfilePage/profile/ProfileContent';
import SettingsContent from '../components/ProfilePage/settings/SettingsContent';
import VerificationContent from '../components/ProfilePage/verification/VerificationContent';
import WithdrawContent from '../components/ProfilePage/withdraw/WithdrawContent';
import useAppContext from '../hooks/useAppContext';
import ProfileNavSelect from '../components/ProfilePage/ProfileNavSelect';

const ProfilePage = () => {
	const { isAsideOpen } = useAppContext();
	const { section } = useParams();
	const activeNav = section || 'profile';

	return (
		<div
			className={`main_home flex flex-col justify-between h-full ${
				isAsideOpen
					? 'md:max-w-[calc(100%-355px)] max-w-full'
					: 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<ProfileNavSelect activeNav={activeNav} />
			<ProfileNav activeNav={activeNav} />
			<div className='font-poppins'>
				{activeNav === 'profile' && <ProfileContent />}
				{activeNav === 'deposit' && <DepositContent />}
				{activeNav === 'withdraw' && <WithdrawContent />}
				{activeNav === 'bonuses' && <BonusesContent />}
				{activeNav === 'verification' && <VerificationContent />}
				{activeNav === 'settings' && <SettingsContent />}
				{activeNav === 'history' && <HistoryContent />}
			</div>
			<FooterBlock />
		</div>
	);
};

export default ProfilePage;
