import { useEffect, useRef, useState } from 'react';
import about_us from '../assets/about_us.jpg';
import HaveQuestions from '../components/general/HaveQuestion';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import useAppContext from '../hooks/useAppContext';

const items = [
	{
		title: 'Total players online',
		num: '54639',
		styleBG: 'linear-gradient(90deg, #387BCE 0%, #388FCE 100%)',
	},
	{
		title: 'Total registered players',
		num: '51M+',
		styleBG: 'linear-gradient(90deg, #38CE6A 0%, #38CEBC 100%)',
	},
	{
		title: 'Total paid to players',
		num: '$24B+',
		styleBG: 'linear-gradient(90deg, #6A38CE 0%, #CE38BF 100%)',
	},
];

const AboutUsPage = () => {
	const { isAsideOpen } = useAppContext();
	const [isExpanded, setIsExpanded] = useState(false);
	const blockRef = useRef(null);
	const [maxHeight, setMaxHeight] = useState('300px'); // Изначальная высота
	const [isSmallScreen, setIsSmallScreen] = useState(false);

	useEffect(() => {
		// Определяем размер экрана
		const checkScreenSize = () => {
			setIsSmallScreen(window.innerWidth < 1280); // xl размер экрана начинается с 1280px
		};

		// Слушаем изменения размера экрана
		window.addEventListener('resize', checkScreenSize);
		checkScreenSize(); // Вызываем сразу, чтобы определить размер экрана на старте

		// Убираем слушателя при размонтировании компонента
		return () => window.removeEventListener('resize', checkScreenSize);
	}, []);

	useEffect(() => {
		if (isSmallScreen && blockRef.current) {
			// Находим высоту первых 2 абзацев только для маленьких экранов
			const paragraphs = blockRef.current.querySelectorAll('p');
			const firstTwoParagraphsHeight = Array.from(paragraphs)
				.slice(0, 2)
				.reduce((total, p) => total + p.offsetHeight + 8, 0); // 8 - отступ между абзацами

			setMaxHeight(isExpanded ? 'none' : `${firstTwoParagraphsHeight}px`);
		} else {
			// Убираем ограничение высоты для экранов >= xl
			setMaxHeight(isExpanded ? 'none' : '300px');
		}
	}, [isExpanded, isSmallScreen]);

	return (
		<div
			className={`main_home flex flex-col justify-between h-full ${
				isAsideOpen
					? 'md:max-w-[calc(100%-355px)] max-w-full'
					: 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<div className='rounded-2xl mt-[30px] mb-5 flex flex-col-reverse sm:grid xl:grid-cols-[55%_40%] gap-4 xl:gap-10 2xl:gap-[70px] bg-[#212A35] p-5 lg:p-[30px]'>
				<div>
					<h3 className='2xl:text-[26px] text-xl sm:text-2xl mb-6 font-semibold'>
						Infinity Bet - Best Online Crypto Casino
					</h3>
					<div
						ref={blockRef}
						style={isSmallScreen ? {
							maxHeight: maxHeight,
							overflow: 'hidden',
							transition: 'max-height 0.5s ease-in-out',
						} : {}}
						className='flex flex-col gap-3 font-medium md:text-base text-sm text-[#758AA3]'
					>
						<p>
							InfinityBet.com has been a leader in the online casino blockchain
							industry since its foundation in 2017. Our platform consistently
							stands out for offering a huge number of original games and
							licensed slots, and is also built on algorithms created on the
							blockchain, which provides a diverse, exciting, and most
							importantly, safe and completely transparent gaming experience for
							players around the world.
						</p>
						<p>
							One of the key advantages of Infinity Bet is its commitment to
							innovation and originality. This is why we comply with all
							revolutionizing casino security standards at every level of user
							interaction with our product.
						</p>
						<p>
							The algorithms of our games and the structure of our project are
							built on a decentralized blockchain, functioning on smart
							contracts audited by independent crypto companies and security
							companies. We also have SOC 2 certification, which guarantees your
							safe and secure experience at every stage.
						</p>
						<p>
							In addition to its original applications, Infinity Bet also offers
							a wide range of licensed slots, which not only expand the variety
							of games available, but also ensure that the platform meets the
							high standards set by the creators of the original content.
						</p>
						<p>
							Deposits and Withdrawals are available in many popular crypto
							coins (BTC, Ethereum, BNB, USDT, etc.), as well as via bank cards
							and other methods, through third-party verified payment merchants.
							The success of Infinity Bet is confirmed by the many satisfied
							players who often visit the site. These players appreciate the
							user-friendly interface of the platform, reliable support service
							and fair gaming practices. Positive reviews and comments from
							these players testify to the quality and honesty of Infinity Bet.
						</p>
					</div>
					<button
						onClick={() => setIsExpanded(!isExpanded)}
						className='font-bold w-full xl:hidden block hover:text-[#FF614C] text-center my-4'
					>
						Read More
					</button>
				</div>
				<div>
					<img className='rounded-3xl h-full object-cover' src={about_us} />
				</div>
			</div>
			<div className='grid xl:grid-cols-3 gap-5'>
				{items.map((item, index) => (
					<div
						key={index}
						className='py-5 mb-5 flex flex-col font-semibold items-center rounded-2xl text-white'
						style={{ background: item.styleBG }}
					>
						<h4 className='text-lg font-semibold'>{item.title}</h4>
						<p className='text-xl'>{item.num}</p>
					</div>
				))}
			</div>
			<HaveQuestions />
			<FooterBlock />
		</div>
	);
};

export default AboutUsPage;
