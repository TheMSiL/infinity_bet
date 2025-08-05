import { useEffect, useState } from 'react';
import qr from '../../../assets/qr.svg';
import { copyToClipboard } from '../../../helpers';

const DepositDetails = ({ depositMethod, activeCurrency, cardValue }) => {
	const [copied, setCopied] = useState({});
	const [timeLeft, setTimeLeft] = useState(30 * 60);

	useEffect(() => {
		setTimeLeft(30 * 60);

		const timer = setInterval(() => {
			setTimeLeft(prevTime => {
				if (prevTime <= 0) {
					clearInterval(timer);
					return 0;
				}
				return prevTime - 1;
			});
		}, 1000);

		return () => clearInterval(timer);
	}, [depositMethod, cardValue]);

	const minutes = Math.floor(timeLeft / 60);
	const seconds = timeLeft % 60;

	return (
		<div className='sm:p-[30px] p-[20px] bg-[#27313D] rounded-2xl w-full lg:w-[628px] xl:w-[44%]'>
			{depositMethod === 'crypto' ? (
				<>
					<h3 className='mb-3 2xl:text-xl text-lg font-semibold'>
						Deposit details
					</h3>
					<p className='mb-[30px] 2xl:text-lg text-sm sm:text-base font-medium'>
						Scan the QR code or copy the{' '}
						{activeCurrency.full || activeCurrency.title} address for deposit
					</p>
					<img
						className='block 2xl:w-[250px] w-[161px] p-3 bg-white mx-auto mb-[30px]'
						src={qr}
					/>
					<p className='text-[#97ACC5] mx-auto w-fit mb-3 2xl:text-lg text-sm sm:text-base'>
						Send only{' '}
						<span className='text-white'>
							{activeCurrency.full
								? `${activeCurrency.title} (${activeCurrency.full})`
								: activeCurrency.title}{' '}
						</span>
						to this address
					</p>
					<p className='text-[#97ACC5] mx-auto text-center mb-3 2xl:text-lg text-sm sm:text-base'>
						An amount less than the minimum will{' '}
						<span className='text-white'>NOT</span> be creditedand is{' '}
						<span className='text-white'>NOT</span> refundable!
					</p>
					<div className='py-3 flex items-center justify-between border-b border-b-[#38414E]'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-sm sm:text-base text-[#97ACC5]'>
								Your <span className='text-white font-semibold'>one-time</span>{' '}
								{activeCurrency.title.toUpperCase()} address:
							</p>
							<p className='2xl:text-xl text-sm sm:text-base font-semibold max-w-full overflow-hidden text-ellipsis'>
								3Bssakl2114jlzp29xakljlk213JWqklSqii213
							</p>
						</div>
						<button
							onClick={() =>
								copyToClipboard(
									'3Bssakl2114jlzp29xakljlk213JWqklSqii213',
									setCopied
								)
							}
							disabled={copied['3Bssakl2114jlzp29xakljlk213JWqklSqii213']}
							className={`rounded-xl flex items-center text-[#25CF30] justify-center flex-shrink-0 bg-[#232931] p-3 ${
								copied['3Bssakl2114jlzp29xakljlk213JWqklSqii213']
									? 'opacity-50'
									: ''
							}`}
						>
							{!copied['3Bssakl2114jlzp29xakljlk213JWqklSqii213'] ? (
								<svg
									xmlns='http://www.w3.org/2000/svg'
									width='16'
									height='16'
									viewBox='0 0 16 16'
									fill='none'
								>
									<g clipPath='url(#clip0_549_23828)'>
										<path
											d='M6.48962 13.0001C4.92761 13.0001 3.65625 11.7288 3.65625 10.1667V3.3335H2.48962C1.47827 3.3335 0.65625 4.1554 0.65625 5.16675V14.1667C0.65625 15.1781 1.47827 16.0001 2.48962 16.0001H10.8229C11.8342 16.0001 12.6562 15.1781 12.6562 14.1667V13.0001H6.48962Z'
											fill='#25CF30'
										/>
										<path
											d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
											fill='#25CF30'
										/>
									</g>
									<defs>
										<clipPath id='clip0_549_23828'>
											<rect width='16' height='16' fill='white' />
										</clipPath>
									</defs>
								</svg>
							) : (
								'copied'
							)}
						</button>
					</div>
					<div className='py-3 mb-6 flex items-center justify-between'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-sm sm:text-base text-[#97ACC5]'>
								Minimum deposit amount:
							</p>
							<p className='2xl:text-xl text-sm sm:text-base font-semibold'>
								0.000375 {activeCurrency.title.toUpperCase()}
							</p>
						</div>
						<button
							onClick={() => copyToClipboard('0.000375', setCopied)}
							disabled={copied['0.000375']}
							className={`rounded-xl flex items-center text-[#25CF30] justify-center flex-shrink-0 bg-[#232931] p-3 ${
								copied['0.000375'] ? 'opacity-50' : ''
							}`}
						>
							{!copied['0.000375'] ? (
								<svg
									xmlns='http://www.w3.org/2000/svg'
									width='16'
									height='16'
									viewBox='0 0 16 16'
									fill='none'
								>
									<g clipPath='url(#clip0_549_23828)'>
										<path
											d='M6.48962 13.0001C4.92761 13.0001 3.65625 11.7288 3.65625 10.1667V3.3335H2.48962C1.47827 3.3335 0.65625 4.1554 0.65625 5.16675V14.1667C0.65625 15.1781 1.47827 16.0001 2.48962 16.0001H10.8229C11.8342 16.0001 12.6562 15.1781 12.6562 14.1667V13.0001H6.48962Z'
											fill='#25CF30'
										/>
										<path
											d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
											fill='#25CF30'
										/>
									</g>
									<defs>
										<clipPath id='clip0_549_23828'>
											<rect width='16' height='16' fill='white' />
										</clipPath>
									</defs>
								</svg>
							) : (
								'copied'
							)}
						</button>
					</div>
					<a
						href='#'
						className='bg-[#25CF30] text_shadow-red font-semibold text-base 2xl:text-lg text-center p-3 w-full rounded-xl border border-transparent hover:border-[#25CF30] hover:bg-transparent'
					>
						Go to the exchanger
					</a>
				</>
			) : (
				<>
					<h3 className='mb-3 2xl:text-xl text-lg font-semibold'>
						Transfer {cardValue || 0} $ to the specified details
					</h3>
					<p className='mb-6 2xl:text-lg text-base font-medium text-[#97ACC5]'>
						Copy the details, open your bank's app and make the transfer in one
						payment.
					</p>
					<div className='flex mb-4 items-center bg-[#232931] py-[6px] px-[10px] w-fit mx-auto rounded-[16px] justify-center gap-1 text-[#97ACC5]'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='16'
							height='16'
							viewBox='0 0 16 16'
							fill='none'
						>
							<path
								d='M8 1C6.61553 1 5.26216 1.41054 4.11101 2.17971C2.95987 2.94888 2.06266 4.04213 1.53285 5.32122C1.00303 6.6003 0.86441 8.00776 1.13451 9.36563C1.4046 10.7235 2.07129 11.9708 3.05026 12.9497C4.02922 13.9287 5.2765 14.5954 6.63437 14.8655C7.99224 15.1356 9.3997 14.997 10.6788 14.4672C11.9579 13.9373 13.0511 13.0401 13.8203 11.889C14.5895 10.7378 15 9.38447 15 8C15 6.14348 14.2625 4.36301 12.9497 3.05025C11.637 1.7375 9.85652 1 8 1ZM11.415 10.275C11.3697 10.3438 11.3081 10.4003 11.2357 10.4396C11.1633 10.4788 11.0824 10.4996 11 10.5C10.9017 10.5011 10.8055 10.4714 10.725 10.415L7.725 8.415C7.65622 8.36971 7.5997 8.30812 7.56044 8.23573C7.52119 8.16333 7.50043 8.08235 7.5 8V3.5C7.5 3.36739 7.55268 3.24021 7.64645 3.14645C7.74022 3.05268 7.86739 3 8 3C8.13261 3 8.25979 3.05268 8.35356 3.14645C8.44733 3.24021 8.5 3.36739 8.5 3.5V7.73L11.275 9.585C11.3846 9.65831 11.4608 9.77195 11.487 9.90118C11.5133 10.0304 11.4874 10.1648 11.415 10.275Z'
								fill='#97ACC5'
							/>
						</svg>
						<span>{`${minutes.toString().padStart(2, '0')} : ${seconds
							.toString()
							.padStart(2, '0')}`}</span>
					</div>
					<div className='py-3 flex items-center justify-between border-b border-b-[#38414E]'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-base text-[#97ACC5]'>
								Transfer amount:
							</p>
							<p className='2xl:text-xl text-base font-semibold'>
								{cardValue || 0} $
							</p>
						</div>
						<button
							onClick={() => copyToClipboard(cardValue || 0, setCopied)}
							disabled={copied[cardValue || 0]}
							className={`rounded-xl flex items-center text-[#25CF30] justify-center flex-shrink-0 bg-[#232931] p-3 ${
								copied[cardValue || 0] ? 'opacity-50' : ''
							}`}
						>
							{!copied[cardValue || 0] ? (
								<svg
									xmlns='http://www.w3.org/2000/svg'
									width='16'
									height='16'
									viewBox='0 0 16 16'
									fill='none'
								>
									<g clipPath='url(#clip0_549_23828)'>
										<path
											d='M6.48962 13.0001C4.92761 13.0001 3.65625 11.7288 3.65625 10.1667V3.3335H2.48962C1.47827 3.3335 0.65625 4.1554 0.65625 5.16675V14.1667C0.65625 15.1781 1.47827 16.0001 2.48962 16.0001H10.8229C11.8342 16.0001 12.6562 15.1781 12.6562 14.1667V13.0001H6.48962Z'
											fill='#25CF30'
										/>
										<path
											d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
											fill='#25CF30'
										/>
									</g>
									<defs>
										<clipPath id='clip0_549_23828'>
											<rect width='16' height='16' fill='white' />
										</clipPath>
									</defs>
								</svg>
							) : (
								'copied'
							)}
						</button>
					</div>
					<div className='py-3 flex items-center justify-between border-b border-b-[#38414E]'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-base text-[#97ACC5]'>
								Card number for transfer:
							</p>
							<p className='2xl:text-xl text-base font-semibold'>
								4444 5555 4444 1111
							</p>
						</div>
						<button
							onClick={() => copyToClipboard('4444 5555 4444 1111', setCopied)}
							disabled={copied['4444 5555 4444 1111']}
							className={`rounded-xl flex items-center text-[#25CF30] justify-center flex-shrink-0 bg-[#232931] p-3 ${
								copied['4444 5555 4444 1111'] ? 'opacity-50' : ''
							}`}
						>
							{!copied['4444 5555 4444 1111'] ? (
								<svg
									xmlns='http://www.w3.org/2000/svg'
									width='16'
									height='16'
									viewBox='0 0 16 16'
									fill='none'
								>
									<g clipPath='url(#clip0_549_23828)'>
										<path
											d='M6.48962 13.0001C4.92761 13.0001 3.65625 11.7288 3.65625 10.1667V3.3335H2.48962C1.47827 3.3335 0.65625 4.1554 0.65625 5.16675V14.1667C0.65625 15.1781 1.47827 16.0001 2.48962 16.0001H10.8229C11.8342 16.0001 12.6562 15.1781 12.6562 14.1667V13.0001H6.48962Z'
											fill='#25CF30'
										/>
										<path
											d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
											fill='#25CF30'
										/>
									</g>
									<defs>
										<clipPath id='clip0_549_23828'>
											<rect width='16' height='16' fill='white' />
										</clipPath>
									</defs>
								</svg>
							) : (
								'copied'
							)}
						</button>
					</div>
					<div className='py-3 flex items-center justify-between border-b border-b-[#38414E]'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-base text-[#97ACC5]'>
								Recipient's bank:
							</p>
							<p className='2xl:text-xl text-base font-semibold'>Any Bank</p>
						</div>
					</div>
					<div className='py-3 mb-2 flex items-center justify-between'>
						<div className='flex flex-col gap-1 w-full max-w-[80%] font-medium'>
							<p className='2xl:text-lg text-base text-[#97ACC5]'>
								Recipient name:
							</p>
							<p className='2xl:text-xl text-base font-semibold'>
								Donald Trump
							</p>
						</div>
					</div>
					<a
						href='#'
						className='bg-[#25CF30] text_shadow-red font-semibold text-base 2xl:text-lg text-center p-3 w-full rounded-xl border border-transparent hover:border-[#25CF30] hover:bg-transparent'
					>
						Confirm payment
					</a>
				</>
			)}
		</div>
	);
};

export default DepositDetails;
