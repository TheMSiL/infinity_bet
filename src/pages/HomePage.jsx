import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import GameSection from '../components/MainPage/GameSection';
import MainAfterSlider from '../components/MainPage/MainAfterSlider';
import MainSlider from '../components/MainPage/MainSlider';
import RecentWins from '../components/MainPage/RecentWins';
import { games } from '../data';
import useAppContext from '../hooks/useAppContext';

const HomePage = () => {
	const { isAsideOpen } = useAppContext();

	return (
		<main
			className={`main_home ${
				isAsideOpen ? 'md:max-w-[calc(100%-355px)] max-w-full' : 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<MainSlider />
			<MainAfterSlider />
			<RecentWins />
			<div className='grid gap-5'>
				<GameSection gameSection={'play_now'} games={games} />
				<GameSection gameSection={'popular'} games={games} />
				<GameSection gameSection={'recent'} games={games} />
			</div>
			<FooterBlock />
		</main>
	);
};

export default HomePage;
