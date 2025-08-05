import gsap from 'gsap';
import { useEffect, useState } from 'react';
import useAppContext from '../../../hooks/useAppContext';
import Overlay from '../Overlay';
import NotificationModal from './NotificationModal';

const Notification = () => {
	const [showNotificationModal, setShowNotificationModal] = useState(false);

	const { messages, setMessages, hasNewMessages, token, setHasNewMessages } =
		useAppContext();

	const handleCloseModal = () => {
		setShowNotificationModal(false);
	};

	useEffect(() => {
		if (messages.length) {
			const pulseCircle = document.querySelector('.pulse-circle');
			if (pulseCircle) {
				gsap.to(pulseCircle, {
					scale: 1.3,
					repeat: -1,
					yoyo: true,
					duration: 0.8,
					ease: 'power1.inOut',
				});
			}
		}
	}, [messages]);

	return (
		<>
			<div
				className={`xl:w-[50px] w-[45px] h-10 480:h-[45px] xl:h-[50px] hover:scale-95 flex items-center justify-center cursor-pointer relative bg-[#2F3A46] rounded-[12px] ${
					showNotificationModal ? 'z-[1000]' : ''
				}`}
				onClick={() => setShowNotificationModal(!showNotificationModal)}
			>
				{hasNewMessages && (
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='28'
						height='28'
						viewBox='0 0 28 28'
						fill='none'
						className='absolute top-[-10px] right-[-10px] pulse-circle'
					>
						<g opacity='0.2' filter='url(#filter0_d_1_1861)'>
							<circle cx='14' cy='14' r='7' fill='#25CF30' />
						</g>
						<g filter='url(#filter1_d_1_1861)'>
							<circle cx='14' cy='14' r='4' fill='#25CF30' />
						</g>
						<defs>
							<filter
								id='filter0_d_1_1861'
								x='0.2'
								y='0.2'
								width='27.6'
								height='27.6'
								filterUnits='userSpaceOnUse'
								colorInterpolationFilters='sRGB'
							>
								<feFlood floodOpacity='0' result='BackgroundImageFix' />
								<feColorMatrix
									in='SourceAlpha'
									type='matrix'
									values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
									result='hardAlpha'
								/>
								<feOffset />
								<feGaussianBlur stdDeviation='3.4' />
								<feComposite in2='hardAlpha' operator='out' />
								<feColorMatrix
									type='matrix'
									values='0 0 0 0 0.145573 0 0 0 0 0.8125 0 0 0 0 0.190034 0 0 0 0.3 0'
								/>
								<feBlend
									mode='normal'
									in2='BackgroundImageFix'
									result='effect1_dropShadow_1_1861'
								/>
								<feBlend
									mode='normal'
									in='SourceGraphic'
									in2='effect1_dropShadow_1_1861'
									result='shape'
								/>
							</filter>
							<filter
								id='filter1_d_1_1861'
								x='3.2'
								y='3.2'
								width='21.6'
								height='21.6'
								filterUnits='userSpaceOnUse'
								colorInterpolationFilters='sRGB'
							>
								<feFlood floodOpacity='0' result='BackgroundImageFix' />
								<feColorMatrix
									in='SourceAlpha'
									type='matrix'
									values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
									result='hardAlpha'
								/>
								<feOffset />
								<feGaussianBlur stdDeviation='3.4' />
								<feComposite in2='hardAlpha' operator='out' />
								<feColorMatrix
									type='matrix'
									values='0 0 0 0 0.145573 0 0 0 0 0.8125 0 0 0 0 0.190034 0 0 0 0.3 0'
								/>
								<feBlend
									mode='normal'
									in2='BackgroundImageFix'
									result='effect1_dropShadow_1_1861'
								/>
								<feBlend
									mode='normal'
									in='SourceGraphic'
									in2='effect1_dropShadow_1_1861'
									result='shape'
								/>
							</filter>
						</defs>
					</svg>
				)}
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='16'
					height='20'
					viewBox='0 0 16 20'
					fill='none'
				>
					<path
						d='M0 17V15H2V8C2 6.61667 2.41667 5.38767 3.25 4.313C4.08333 3.23834 5.16667 2.534 6.5 2.2V1.5C6.5 1.08334 6.646 0.729336 6.938 0.438002C7.23 0.146669 7.584 0.000668939 8 2.27273e-06C8.416 -0.000664394 8.77033 0.145336 9.063 0.438002C9.35567 0.730669 9.50133 1.08467 9.5 1.5V2.2C10.8333 2.53334 11.9167 3.23767 12.75 4.313C13.5833 5.38834 14 6.61734 14 8V15H16V17H0ZM8 20C7.45 20 6.97933 19.8043 6.588 19.413C6.19667 19.0217 6.00067 18.5507 6 18H10C10 18.55 9.80433 19.021 9.413 19.413C9.02167 19.805 8.55067 20.0007 8 20Z'
						fill={messages ? '#9AACC6' : '#C6D3E7'}
					/>
				</svg>
			</div>
			{showNotificationModal && (
				<Overlay onClose={handleCloseModal} type='menu'>
					<NotificationModal
						showNotificationModal={showNotificationModal}
						setShowNotificationModal={handleCloseModal}
						messages={messages}
						token={token}
						setMessages={setMessages}
						setHasNewMessages={setHasNewMessages}
					/>
				</Overlay>
			)}
		</>
	);
};

export default Notification;
