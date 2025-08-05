import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import useAppContext from '../../../hooks/useAppContext';

const NotificationItem = ({ item, token }) => {
	const [isExpanded, setIsExpanded] = useState(false);
	const [isOver100px, setIsOver100px] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	const textRef = useRef(null);
	const [itemStatus, setItemStatus] = useState(item.status);

	console.log(item);
	

		const updateStatus = async id => {
		axios
			.post(
				'https://housestrixool.site/updateMessage',
				{ id: id },
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			)
			.then(res => {
				if (itemStatus === 'NEW') {
					setItemStatus('READ');
				}
			});
	};

	useEffect(() => {
		const checkHeight = () => {
			if (textRef.current) {
				setIsOver100px(textRef.current.scrollHeight > 100);
			}
		};

		checkHeight();
		window.addEventListener('resize', checkHeight);

		return () => {
			window.removeEventListener('resize', checkHeight);
		};
	}, [isExpanded]);

	return (
		<div className='bg-[#3A4351] mb-3 pt-4 pb-7 px-3 rounded-xl 480:max-w-[430px] notification_item z-[5] relative'>
			{itemStatus === 'READ' && !isHovered && (
				<span className='absolute top-0 left-0 bg-[#3a4351cc] rounded-xl block w-full h-full bg-red z-20 pointer-events-none'></span>
			)}
			<div className='flex items-center justify-between mb-4'>
				<span className='text-sm text-[#94A0B1]'>
					{new Date(item.created_at).toLocaleString()}
				</span>
			</div>
			<h5
				className='font-semibold text-xl mb-4 notification_title'
				dangerouslySetInnerHTML={{ __html: item.title }}
			/>

			<div
				ref={textRef}
				className={`overflow-hidden grid gap-2 relative transition-none ${
					isExpanded ? 'max-h-[500px]' : 'max-h-[100px]'
				}`}
			>
				<div
					className='flex flex-col gap-5'
					dangerouslySetInnerHTML={{ __html: item.text }}
				/>
			</div>

			{isOver100px && (
				<svg
					onClick={() => {
						setIsExpanded(!isExpanded);
						if (itemStatus === 'READ') {
							setIsHovered(!isHovered);
						} else if (itemStatus === 'NEW') {
							updateStatus(item.id);
							setIsHovered(!isHovered);
						}
					}}
					className={`block w-[21px] mx-auto cursor-pointer relative z-20 transition-transform ${
						isExpanded ? 'rotate-180' : 'rotate-0'
					}`}
					xmlns='http://www.w3.org/2000/svg'
					width='21'
					height='20'
					viewBox='0 0 21 20'
					fill='none'
				>
					<path
						d='M0 6C0 2.68629 2.68629 0 6 0H15C18.3137 0 21 2.68629 21 6V14C21 17.3137 18.3137 20 15 20H6C2.68629 20 0 17.3137 0 14V6Z'
						fill='#343C49'
					/>
					<path
						d='M7.28902 9.4894L9.81392 11.7453C9.90411 11.826 10.0112 11.8901 10.1292 11.9338C10.2471 11.9775 10.3735 12 10.5012 12C10.6289 12 10.7553 11.9775 10.8732 11.9338C10.9912 11.8901 11.0983 11.826 11.1885 11.7453L13.7134 9.4894C14.3275 8.94067 13.8889 8 13.0212 8L7.97143 8C7.1038 8 6.67486 8.94068 7.28902 9.4894Z'
						fill='#FF614C'
					/>
				</svg>
			)}
		</div>
	);
};

export default NotificationItem;
