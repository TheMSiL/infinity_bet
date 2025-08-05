import NotificationItem from './NotificationItem';

const NotificationModal = ({ setShowNotificationModal, token, messages }) => {
	return (
		<div
			className='max-w-[1920px] mx-auto relative'
			onClick={e => e.stopPropagation()}
		>
			<div className='absolute top-[90px] right-0 480:right-[20px] 480:pl-0 sm:right-[30px]'>
				<div className='grid sm:max-h-[75vh] modal_height overflow-auto'>
					{messages.length > 0 ? (
						messages.map(item => (
							<NotificationItem key={item.id} token={token} item={item} />
						))
					) : (
						<div className='bg-[#3A4351] p-3 rounded-xl w-screen 480:w-[430px] flex items-center justify-center text-center notification_item z-[5] relative'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='13'
								height='13'
								viewBox='0 0 13 13'
								fill='none'
								className='absolute top-3 right-3 cursor-pointer'
								onClick={() => setShowNotificationModal(false)}
							>
								<path
									d='M1.1967 1.19673C1.54817 0.845262 2.11802 0.845262 2.46949 1.19673L11.8033 10.5305C12.1548 10.882 12.1548 11.4519 11.8033 11.8033C11.4518 12.1548 10.882 12.1548 10.5305 11.8033L1.1967 2.46953C0.845227 2.11805 0.845227 1.54821 1.1967 1.19673Z'
									fill='#8793A5'
								/>
								<path
									d='M1.1967 11.8033C0.845227 11.4519 0.845228 10.882 1.1967 10.5305L10.5305 1.19673C10.882 0.845262 11.4518 0.845262 11.8033 1.19673C12.1548 1.54821 12.1548 2.11805 11.8033 2.46953L2.46949 11.8033C2.11802 12.1548 1.54817 12.1548 1.1967 11.8033Z'
									fill='#8793A5'
								/>
							</svg>
							<p className='text-lg my-3 font-medium'>Нет уведомлений</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default NotificationModal;
