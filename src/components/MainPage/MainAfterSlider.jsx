import { useState } from 'react';
import cards from '../../assets/main_slider/cards.png';
import women from '../../assets/main_slider/women.png';
import Overlay from '../general/Overlay';
import MainSliderTimer from './MainSliderTimer';
import TournamentModal from './TournamentModal';

const tournaments = [
	{
		title: 'Season of Fortune',
		afterTitle: 'Million-Dollar Lottery',
		timer_until: '2025-03-25T00:00:00',
		img: women,
		join_link: '#',
		color: 'gold',
		details_info: {
			prize: '1,000,000 $',
			rules: [
				'Турнир проводится с 15 ноября 2024 года по 30 ноября 2024 года.',
				"Участвовать могут все зарегистрированные пользователи старше 18 лет. Для участия необходимо сделать минимальный депозит от 50 долларов и играть на выбранных слотах: Book of Ra, Lucky Lady's Charm, и Gonzo's Quest.",
				'За каждые 10 долларов ставок вы получаете 1 очко. Очки начисляются автоматически и суммируются на протяжении всего турнира. Победители определяются по количеству набранных очков. Общий призовой фонд турнира составляет 10 000 долларов и распределяется следующим образом: 1 место — 5 000 долларов, 2 место — 3 000 долларов, 3 место — 2 000 долларов. Призы начисляются на игровой счет победителя в течение 24 часов.',
				'В случае равного количества очков преимущество получает игрок, раньше начавший участие. Все выигрыши подлежат отыгрышу с вейджером х30. Казино оставляет за собой право изменить правила или завершить турнир в любое время. Если у вас возникли вопросы, свяжитесь с нашей службой поддержки через чат или электронную почту. Удачи и больших побед!',
			],
		},
	},
	{
		title: 'Season of Fortune',
		afterTitle: 'Happy Hours Extravaganza',
		timer_until: '2025-02-25T00:00:00',
		join_link: '#',
		img: cards,
		color: 'purple',
		details_info: {
			prize: '1,500,000 $',
			rules: [
				'Турнир проводится с 15 ноября 2024 года по 30 ноября 2024 года.',
				"Участвовать могут все зарегистрированные пользователи старше 18 лет. Для участия необходимо сделать минимальный депозит от 50 долларов и играть на выбранных слотах: Book of Ra, Lucky Lady's Charm, и Gonzo's Quest.",
				'За каждые 10 долларов ставок вы получаете 1 очко. Очки начисляются автоматически и суммируются на протяжении всего турнира. Победители определяются по количеству набранных очков. Общий призовой фонд турнира составляет 10 000 долларов и распределяется следующим образом: 1 место — 5 000 долларов, 2 место — 3 000 долларов, 3 место — 2 000 долларов. Призы начисляются на игровой счет победителя в течение 24 часов.',
				'В случае равного количества очков преимущество получает игрок, раньше начавший участие. Все выигрыши подлежат отыгрышу с вейджером х30. Казино оставляет за собой право изменить правила или завершить турнир в любое время. Если у вас возникли вопросы, свяжитесь с нашей службой поддержки через чат или электронную почту. Удачи и больших побед!',
			],
		},
	},
];

const MainAfterSlider = () => {
	const [clickedButtons, setClickedButtons] = useState([]);
	const [openModal, setOpenModal] = useState(false);
	const [modalData, setModalData] = useState(null);

	const handleJoinClick = index => {
		if (!clickedButtons.includes(index)) {
			setClickedButtons(prev => [...prev, index]);
		}
	};

	const handleMoreDetails = (data, index) => {
		setModalData({
			...data,
			isClicked: clickedButtons.includes(index),
			index,
			onJoin: () => handleJoinClick(index),
		});
		setOpenModal(true);
	};

	const closeModal = () => {
		setOpenModal(false);
		setModalData(null);
	};

	return (
		<>
			{openModal && (
				<Overlay onClose={closeModal}>
					<TournamentModal data={modalData} onClose={closeModal} />
				</Overlay>
			)}
			<div className='grid xl:grid-cols-2 items-center gap-3 xl:mt-0 mt-5 mb-14'>
				{tournaments.map((item, index) => (
					<div
						key={index}
						className={`rounded-2xl h-full overflow-hidden 480:overflow-visible px-4 480:px-6 ${
							item.color === 'gold' ? 'bg_gold' : 'bg_purple'
						} flex justify-between mx-auto max-w-[700px] 2xl:max-w-full w-full relative`}
					>
						<div className='480:py-8 py-6 max-w-[60%] lg:max-w-[55%] relative z-10'>
							<h3 className='text-xl lg:text-3xl font-bold'>{item.title}</h3>
							<p className='font-bold mb-3 480:mb-6'>{item.afterTitle}</p>
							<MainSliderTimer
								color={item.color}
								timerUntil={item.timer_until}
							/>
							<div className='flex lg:flex-row flex-col lg:items-center gap-2'>
								<button
									onClick={() => handleJoinClick(index)}
									disabled={clickedButtons.includes(index)}
									className={`text-[#1A1F25] font-semibold w-full lg:w-[148px] h-[45px] flex items-center justify-center rounded-xl border ${
										clickedButtons.includes(index)
											? 'bg-gray-300 text-gray-500 cursor-not-allowed'
											: 'bg-white hover:bg-transparent hover:text-white'
									}`}
								>
									{clickedButtons.includes(index) ? 'Play' : '🎰 Play in'}
								</button>
								<button
									onClick={() => handleMoreDetails(item, index)}
									className='font-semibold w-full lg:w-[148px] h-[45px] flex items-center justify-center rounded-xl border hover:bg-white hover:text-[#1A1F25]'
								>
									Learn more
								</button>
							</div>
						</div>
						<img
							className='absolute bottom-0 right-[-20px] 480:right-0 md:opacity-85 lg:opacity-100 xl:opacity-85 opacity-100 2xl:opacity-100 h-[215px] lg:h-[260px]'
							src={item.img}
						/>
					</div>
				))}
			</div>
		</>
	);
};

export default MainAfterSlider;
