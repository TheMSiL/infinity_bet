import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export const ScrollRestoration = ({ scrollRef, children }) => {
	const location = useLocation();

	useEffect(() => {
		if (scrollRef?.current) {
			scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}, [location, scrollRef]);

	return <>{children}</>;
};
