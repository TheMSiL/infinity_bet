import { useState, useEffect } from 'react';
import useAppContext from '../../hooks/useAppContext';

const ScrollToTopButton = ({ scrollRef }) => {
	const [isVisible, setIsVisible] = useState(false);

	const { isAsideOpen } = useAppContext();

	useEffect(() => {
		const handleScroll = () => {
			if (scrollRef.current && scrollRef.current.scrollTop > 200) {
				setIsVisible(true);
			} else {
				setIsVisible(false);
			}
		};

		const contentElement = scrollRef.current;
		if (contentElement) {
			contentElement.addEventListener('scroll', handleScroll);
		}

		return () => {
			if (contentElement) {
				contentElement.removeEventListener('scroll', handleScroll);
			}
		};
	}, [scrollRef]);

	const scrollToTop = () => {
		if (scrollRef.current) {
			scrollRef.current.scrollTo({
				top: 0,
				behavior: 'smooth',
			});
		}
	};

	if (!isVisible) return null;

	return (
		<>
			<button
				onClick={scrollToTop}
				className={`fixed bottom-4 p-3 z-[200] bg-[#ff614c] text-white rounded-[50%] w-10 flex items-center justify-center h-10 shadow-lg hover:bg-[#cc4d3c] ${
					isAsideOpen ? 'left-[300px]' : 'left-5'
				}`}
			>
				<svg
					fill='#FFF'
					height='40px'
					width='40px'
					version='1.1'
					id='Layer_1'
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 0 330 330'
					stroke='#FFF'
				>
					<g id='SVGRepo_bgCarrier' strokeWidth='0' />

					<g
						id='SVGRepo_tracerCarrier'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>

					<g id='SVGRepo_iconCarrier'>
						{' '}
						<path
							id='XMLID_224_'
							d='M325.606,229.393l-150.004-150C172.79,76.58,168.974,75,164.996,75c-3.979,0-7.794,1.581-10.607,4.394 l-149.996,150c-5.858,5.858-5.858,15.355,0,21.213c5.857,5.857,15.355,5.858,21.213,0l139.39-139.393l139.397,139.393 C307.322,253.536,311.161,255,315,255c3.839,0,7.678-1.464,10.607-4.394C331.464,244.748,331.464,235.251,325.606,229.393z'
						/>{' '}
					</g>
				</svg>
			</button>
		</>
	);
};

export default ScrollToTopButton;
