import { useLocation } from 'react-router-dom';

const CurrencyContent = ({
	currencies,
	currentCurrency,
	handleCurrencyChange,
	depositStep,
	withdrawalStep,
}) => {
	const location = useLocation();

	const isEditable = () => {
		// Разрешаем изменение валюты в зависимости от текущего пути и шагов
		if (location.pathname === '/deposit' && depositStep === '1') {
			return true;
		}
		if (location.pathname === '/withdrawal' && withdrawalStep === '1') {
			return true;
		}
		if (location.pathname === '/') {
			return true;
		}
		return false;
	};

	return (
		<>
			<h4 className='text-xl font-semibold mb-5'>Отображаемая валюта</h4>
			<ul>
				{currencies.map(currency => {
					// Если нельзя менять валюту, показываем только текущую
					if (!isEditable() && currentCurrency.short !== currency.short) {
						return null;
					}

					return (
						<li
							className='flex items-center justify-between hover:bg-[#434E5F] p-3 border-b cursor-pointer bg-transparent border-b-[#434E5F]'
							key={currency.short}
							onClick={() => isEditable() && handleCurrencyChange(currency)}
						>
							<div className='flex items-center gap-3 text-[#94A0B1] font-semibold'>
								<span className='text-white w-[60px]'>{currency.name}</span>(
								{currency.short})
							</div>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='16'
								height='16'
								viewBox='0 0 16 16'
								fill='none'
							>
								<circle
									cx='8'
									cy='8'
									r='8'
									fill={
										currentCurrency.short === currency.short
											? '#25CF30'
											: '#505B6C'
									}
								/>
								<path
									d='M4 9.51768L5.98954 10.8871C6.11653 10.9745 6.2754 11.0134 6.43296 10.9959C6.59052 10.9783 6.73459 10.9055 6.83508 10.7928L12 5'
									stroke={
										currentCurrency.short === currency.short
											? '#FFF'
											: '#3A4351'
									}
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
							</svg>
						</li>
					);
				})}
			</ul>
		</>
	);
};

export default CurrencyContent;
