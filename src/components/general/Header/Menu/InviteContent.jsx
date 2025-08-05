import invite_img from '../../../../assets/invite_img.png';
import { useState } from 'react';
const invited_friends = [
	{
		name: 'Anton Mishakov',
		date: '25.11.2024',
	},
	{
		name: 'Kristina Vinokur',
		date: '25.11.2024',
	},
	{
		name: 'Dmitry Golubkov',
		date: '25.11.2024',
	},
];

const InviteContent = () => {
	const [copied, setCopied] = useState(false);

	const handleCopyLink = () => {
		const link = 'https://example.com/invite?3weTF';
		navigator.clipboard
			.writeText(link)
			.then(() => {
				// Устанавливаем состояние "скопировано"
				setCopied(true);
				// Через 2 секунды сбрасываем состояние
				setTimeout(() => {
					setCopied(false);
				}, 3000);
			})
			.catch(err => {
				console.error('Ошибка при копировании: ', err);
			});
	};

	return (
		<div className='overflow-auto grid free_height'>
			<img className='block w-full mb-6 pt-6' src={invite_img} />
			<h3 className='text-xl text-center pb-6 border-b border-b-[#434E5F]'>
				Приглашай друзей и зарабатывай <br />{' '}
				<span className='inline-flex mt-2 items-center justify-center rounded-xl w-[75px] h-[31px] bg-[#FF614C]'>
					350 ₴
				</span>{' '}
				за каждого
			</h3>
			<div className='grid grid-cols-2 text-center pt-6 pb-3 items-center justify-items-center justify-center border-b border-b-[#434E5F]'>
				<div className='font-semibold'>
					<span className='text-[#6F7F97] text-[48px]'>0</span>
					<p>
						Приглашено <br /> друзей
					</p>
				</div>
				<div className='font-semibold'>
					<span className='text-[#6F7F97] text-[48px]'>0</span>
					<p>
						Получено <br /> бонусов
					</p>
				</div>
			</div>
			<div className='pt-6'>
				<div
					className='border py-[18px] px-5 bg-[#2D3541] mb-8 rounded-xl border-dashed cursor-pointer border-[#2394E6]'
					onClick={handleCopyLink}
				>
					<p className='mb-1 font-semibold'>
						{copied ? 'Скопировано' : 'Скопировать ссылку'}
					</p>
					<div className='flex gap-5 items-center'>
						<span className='font-medium text-sm text-[#2394E6]'>
							https://example.com/invite?3weTF
						</span>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='16'
							height='16'
							viewBox='0 0 16 16'
							fill='none'
							className='flex-shrink-0'
						>
							<g clipPath='url(#clip0_1_14768)'>
								<path
									d='M6.48962 13C4.92761 13 3.65625 11.7286 3.65625 10.1666V3.33337H2.48962C1.47827 3.33337 0.65625 4.15527 0.65625 5.16663V14.1666C0.65625 15.178 1.47827 16 2.48962 16H10.8229C11.8342 16 12.6562 15.178 12.6562 14.1666V13H6.48962Z'
									fill='#25CF30'
								/>
								<path
									d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
									fill='#25CF30'
								/>
							</g>
							<defs>
								<clipPath id='clip0_1_14768'>
									<rect width='16' height='16' fill='white' />
								</clipPath>
							</defs>
						</svg>
					</div>
				</div>
				<h4 className='text-xl mb-7 font-bold'>От друга требуется</h4>
				<ul className='flex flex-col gap-4 mb-8'>
					<li className='flex items-center gap-3'>
						<div className='flex-shrink-0 w-6 h-6 flex items-center justify-center pr-[1px] bg-[#FF614C] rounded-[50%]'>
							1
						</div>
						<p className='font-semibold'>Зарегистрироваться по вашей ссылке</p>
					</li>
					<li className='flex items-center gap-3'>
						<div className='flex-shrink-0 w-6 h-6 flex items-center justify-center pr-[1px] bg-[#FF614C] rounded-[50%]'>
							2
						</div>
						<p className='font-semibold'>Пройти KYC и подтвердить E-mail</p>
					</li>
					<li className='flex items-center gap-3'>
						<div className='flex-shrink-0 w-6 h-6 flex items-center justify-center pr-[1px] bg-[#FF614C] rounded-[50%]'>
							3
						</div>
						<p className='font-semibold'>Сделать депозитов на 800 ₴</p>
					</li>
				</ul>
				<p className='font-semibold text-xl mb-3'>
					Список приглашенных игроков
				</p>
				{invited_friends.length ? (
					invited_friends.map(item => {
						return (
							<div
								className='py-3 flex items-center justify-between border-b border-b-[#434E5F] text-[#6F7F97]'
								key={item.name}
							>
								<p className='text-white font-semibold'>{item.name}</p>
								<p>{item.date}</p>
							</div>
						);
					})
				) : (
					<>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='77'
							height='77'
							viewBox='0 0 77 77'
							fill='none'
							className='block w-full mb-9 mt-5'
						>
							<path
								d='M17.9089 20.593C17.9089 15.1314 20.0784 9.8935 23.94 6.03156C27.8016 2.16962 33.0392 0 38.5003 0C43.9615 0 49.199 2.16962 53.0607 6.03156C56.9223 9.8935 59.0918 15.1314 59.0918 20.593C59.0918 26.0546 56.9223 31.2925 53.0607 35.1545C49.199 39.0164 43.9615 41.186 38.5003 41.186C33.0392 41.186 27.8016 39.0164 23.94 35.1545C20.0784 31.2925 17.9089 26.0546 17.9089 20.593ZM37.777 46.5975C37.9311 46.5743 38.0866 46.5611 38.2425 46.5581H38.7582C38.9157 46.5581 39.0709 46.5713 39.2237 46.5975L65.348 51.1925L65.4841 51.2211C70.2971 52.3313 75.4682 55.3863 76.4745 61.3207L76.4888 61.4245L76.8971 64.5654V64.5726C77.8425 71.7676 72.1378 77 65.4017 77C65.2531 76.9973 65.1048 76.9853 64.9576 76.9642H11.599C4.8629 76.9642 -0.8454 71.7282 0.103596 64.5296L0.511843 61.4174L0.529749 61.3099C1.53246 55.483 6.74657 52.2561 11.5488 51.214L11.6527 51.1925L37.777 46.5975Z'
								fill='#434E60'
							/>
						</svg>
						<p className='text-[#94A0B1] text-center pb-3'>
							Вы еще никого не пригласили
						</p>
					</>
				)}
			</div>
		</div>
	);
};

export default InviteContent;
