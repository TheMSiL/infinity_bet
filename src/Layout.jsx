import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BanModal from './components/general/BanModal';
import Header from './components/general/Header/Header';
import Loader from './components/general/Loader';
import MessageButton from './components/general/MessageButton';
import { ScrollRestoration } from './components/general/ScrollRestoration';
import useAppContext from './hooks/useAppContext';
import Overlay from './components/general/Overlay';
import Aside from './components/general/Aside/Aside';
import ScrollToTopButton from './components/general/ScrollToTopButton'

const Layout = () => {
	const {
		isLoaded,
		hasBan,
		setIsLoaded,
		setDepositStep,
		setWithdrawalStep,
		hasError,
		isAsideOpen,
		setIsAsideOpen,
	} = useAppContext();
	const location = useLocation();

	const toggleAside = () => {
		setIsAsideOpen(!isAsideOpen);
	};

	const scrollRef = useRef(null);

	useEffect(() => {
		if (hasError === false) {
			setDepositStep('1');
			setWithdrawalStep('1');

			const timer = setTimeout(() => {
				setIsLoaded(true);
			}, 2000);

			return () => clearTimeout(timer);
		}
	}, [location, setIsLoaded, hasError]);

	useEffect(() => {
		const setViewportHeight = () => {
			const vh = window.innerHeight * 0.01;
			document.documentElement.style.setProperty('--vh', `${vh}px`);
		};

		// Устанавливаем значение при загрузке
		setViewportHeight();

		// Добавляем слушатель события resize
		const handleResize = () => {
			requestAnimationFrame(setViewportHeight); // Обновляем через requestAnimationFrame
		};
		window.addEventListener('resize', handleResize);

		// Удаляем слушатель при размонтировании компонента
		return () => {
			window.removeEventListener('resize', handleResize);
		};
	}, []);

	return (
		<ScrollRestoration scrollRef={scrollRef}>
			<div className='wrapper text-base'>
				{hasBan === 1 ? (
					<Overlay>
						<BanModal />
					</Overlay>
				) : !isLoaded ? (
					<Loader />
				) : (
					<>
						<div className='relative top-0'>
							<Header />
						</div>
						<div className='general'>
							<div
								className='content flex items-start justify-between gap-5 xl:gap-10 relative'
								ref={scrollRef}
							>
								<Aside isAsideOpen={isAsideOpen} toggleAside={toggleAside} />
								<Outlet />
							</div>
						</div>
						<MessageButton />
						<ScrollToTopButton scrollRef={scrollRef} />
					</>
				)}
			</div>
		</ScrollRestoration>
	);
};

export default Layout;
