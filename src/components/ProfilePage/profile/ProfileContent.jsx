import ProfileInfo from './ProfileInfo';
import ProfileVip from './ProfileVip';
import ProfileKYC from './ProfileKYC';
import ProfileRake from './ProfileRake';
import LastGames from './LastGames';

const ProfileContent = ({ setActiveNav }) => {
	return (
		<>
			<div className='grid lg:grid-cols-2 gap-3 mb-12'>
				<ProfileInfo />
				<ProfileVip />
				<ProfileKYC />
				<ProfileRake />
			</div>
			<h3 className='text-xl 2xl:text-2xl font-semibold mb-6'>
				Your last games
			</h3>
			<LastGames />
		</>
	);
};

export default ProfileContent;
