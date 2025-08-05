import { useParams } from 'react-router-dom';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { useRef } from 'react';

const GameDetailPage = () => {
	const { gameTitle } = useParams();
	const contentRef = useRef(null);

	return (
		<div className='content' ref={contentRef}>
			<ScrollToTopButton scrollRef={contentRef} />
			<div className='content_container flex items-center justify-center'>
				<h1 className='text-5xl'>{gameTitle}</h1>
			</div>
		</div>
	);
};

export default GameDetailPage;
