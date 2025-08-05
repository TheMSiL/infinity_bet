import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { currencies, menu_items } from '../../../../data';
import useAppContext from '../../../../hooks/useAppContext';
import ContentForItem from './ContentForItem';
import MenuItem from './MenuItem';
import MenuLoader from './MenuLoader';

const MenuModal = ({ setShowMenuModal }) => {
	const {
		currentCurrency,
		setCurrentCurrency,
		userId,
		setBalance,
		balance,
		token,
		depositStep,
		withdrawalStep,
	} = useAppContext();
	const [copied, setCopied] = useState(false);
	const [selectedMenuItem, setSelectedMenuItem] = useState(null);
	const [loading, setLoading] = useState(true);
	const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
	const menuModalCont = useRef(null);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth <= 640);
		};

		window.addEventListener('resize', handleResize);

		return () => window.removeEventListener('resize', handleResize);
	}, []);

	const handleMenuItemClick = item => {
		setSelectedMenuItem(item);
		if (menuModalCont.current) {
			menuModalCont.current.scrollTo({
				top: 0,
				behavior: 'smooth',
			});
		}
		setLoading(true);
	};

	const handleBack = () => {
		setSelectedMenuItem(null);
	};

	const playedAmount = 7200;
	const totalAmount = 15421;
	const widthPercentage = (playedAmount / totalAmount) * 100;

	const handleCopy = async () => {
		try {
			if (navigator.clipboard) {
				await navigator.clipboard.writeText(userId);
				setCopied(true);
				setTimeout(() => setCopied(false), 2000);
			} else {
				window.prompt('Скопируйте вручную ваш ID:', userId);
			}
		} catch (error) {
			console.error('Ошибка при копировании:', error);
			window.prompt('Скопируйте вручную ваш ID:', userId);
		}
	};

	const fetchCurrency = currency => {
		axios
			.post(
				'https://housestrixool.site/Change',
				{
					to_currency: currency.short,
				},
				{
					headers: {
						Authorization: `Bearer ${token}`, // Используем токен
					},
				}
			)
			.then(res => {
				console.log('ChangeCurrency:', res);
				if (res.status === 200) {
					setCurrentCurrency(currency);
					setBalance(res.data.data.balance);
				}
			})
			.catch(error => {
				console.error('Ошибка при запросе ChangeCurrency:', error);
			});
	};

	const handleCurrencyChange = currency => {
		fetchCurrency(currency);
	};

	return (
		<div
			className='480:max-w-[1920px] max-w-full mx-auto relative'
			onClick={e => e.stopPropagation()}
		>
			<div
				ref={menuModalCont}
				className={`absolute top-[90px] 480:right-[0px] modal_height sm:right-[50px] bg-[#3A4351] rounded-xl w-full 480:w-[430px] p-5 ${
					selectedMenuItem
						? 'overflow-hidden'
						: loading
						? 'no-scroll'
						: 'overflow-auto'
				}`}
			>
				{loading && <MenuLoader loading={loading} setLoading={setLoading} />}
				{selectedMenuItem && (
					<div className='bg-[#3A4351] rounded-xl h-full absolute overflow-auto z-50 top-0 left-0 pb-5 px-5 w-full'>
						<ContentForItem
							currencies={currencies}
							handleBack={handleBack}
							item={selectedMenuItem}
							currentCurrency={currentCurrency}
							handleCurrencyChange={handleCurrencyChange}
							setShowMenuModal={setShowMenuModal}
							depositStep={depositStep}
							withdrawalStep={withdrawalStep}
						/>
					</div>
				)}
				<div className='grid gap-1'>
					<span className='font-medium'>Ваш баланс:</span>
					<p className='font-bold text-3xl mb-4'>
						{balance} {currentCurrency.symbol}
					</p>
				</div>
				<div className='h-2 mb-2 w-full bg-[#4C5665] rounded-xl'>
					<span
						className='bg-[#25CF30] block h-full rounded-xl'
						style={{ width: `${widthPercentage}%` }}
					></span>
				</div>
				<div className='flex items-center justify-between text-[#94A0B1] font-medium mb-5'>
					<span>Отыграно:</span>
					<div>
						<span className='text-white'>
							{playedAmount}
							{currentCurrency.symbol}{' '}
						</span>
						/
						<span>
							{totalAmount}
							{currentCurrency.symbol}
						</span>
					</div>
				</div>
				<div className='grid grid-cols-2 items-center gap-2 pb-5 border-b border-b-[#434E5F]'>
					<NavLink
						to='/deposit'
						className='bg-[#25CF30] hover:scale-95 rounded-xl h-10 font-bold flex items-center gap-2 justify-center'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='12'
							height='12'
							viewBox='0 0 12 12'
							fill='none'
						>
							<path
								d='M1.6 6.59586H5.25V10.2174C5.25 10.6302 5.58685 10.9629 6 10.9629C6.41315 10.9629 6.75 10.6302 6.75 10.2174V6.59586H10.4C10.8131 6.59586 11.15 6.26314 11.15 5.85035C11.15 5.43756 10.8131 5.10484 10.4 5.10484H6.75V1.48327C6.75 1.07047 6.41315 0.737756 6 0.737756C5.58685 0.737756 5.25 1.07047 5.25 1.48327V5.10484H1.6C1.18685 5.10484 0.85 5.43756 0.85 5.85035C0.85 6.26314 1.18685 6.59586 1.6 6.59586Z'
								fill='white'
								stroke='white'
								strokeWidth='0.3'
							/>
						</svg>
						<span>Пополнение</span>
					</NavLink>
					<NavLink
						to='/withdrawal'
						className='bg-[#FF614C] red_shadow hover:scale-95 rounded-xl h-10 font-bold flex items-center gap-2 justify-center'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='9'
							height='10'
							viewBox='0 0 9 10'
							fill='none'
						>
							<path
								d='M0.519997 5.08119C0.91165 4.25246 1.51189 3.52823 2.26769 2.97249L3.87548 1.80424C3.95572 1.74513 4.00848 1.65853 4.0225 1.56292C4.02881 1.51549 4.02513 1.46734 4.0117 1.42126C3.99826 1.37519 3.97534 1.33212 3.94425 1.29454L2.91033 0.0135318L9 0L7.43964 5.59765L6.4081 4.32567C6.37743 4.28755 6.33912 4.2556 6.29538 4.23166C6.25164 4.20771 6.20335 4.19225 6.15329 4.18617C6.10324 4.18009 6.05241 4.1835 6.00375 4.19622C5.95509 4.20894 5.90956 4.23071 5.8698 4.26026L3.13087 6.26748C1.87082 7.19147 1.00357 8.51677 0.688364 10C0.269027 9.25139 0.0348268 8.42164 0.00359558 7.57394C-0.0276357 6.72625 0.144926 5.88295 0.50814 5.10825C0.511068 5.09886 0.515042 5.08978 0.519997 5.08119Z'
								fill='white'
							/>
						</svg>
						<span>Вывести</span>
					</NavLink>
				</div>
				<div className='grid'>
					{menu_items.map(item => {
						return (
							<MenuItem
								key={item.title}
								currency={currentCurrency.short}
								item={item}
								handleMenuItemClick={handleMenuItemClick}
							/>
						);
					})}
				</div>
				<div
					className='flex items-center justify-center gap-3 pt-5 pb-1 cursor-pointer'
					onClick={handleCopy}
				>
					<span className='text-[#798699] font-medium'>
						{copied ? 'Скопировано' : 'Скопировать мой ID'}
					</span>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='15'
						height='16'
						viewBox='0 0 15 16'
						fill='none'
					>
						<path
							d='M5.83337 13C4.27136 13 3 11.7286 3 10.1666V3.33337H1.83337C0.822021 3.33337 0 4.15527 0 5.16663V14.1666C0 15.178 0.822021 16 1.83337 16H10.1666C11.178 16 12 15.178 12 14.1666V13H5.83337Z'
							fill='#798699'
						/>
						<path
							d='M14.6666 1.83337C14.6666 0.820679 13.8459 0 12.8334 0H5.83337C4.82068 0 4 0.820679 4 1.83337V10.1666C4 11.1793 4.82068 12 5.83337 12H12.8334C13.8459 12 14.6666 11.1793 14.6666 10.1666V1.83337Z'
							fill='#798699'
						/>
					</svg>
				</div>
			</div>
		</div>
	);
};

export default MenuModal;
