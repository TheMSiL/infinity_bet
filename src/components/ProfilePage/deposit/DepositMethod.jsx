import cards_img from '../../../assets/cards.svg';
import { crypto_currency, exchangers } from '../../../data';

const variables = [
	{
		num: 50,
	},
	{
		num: 100,
	},
	{
		num: 200,
	},
	{
		num: 500,
		top: true,
	},
	{
		num: 1000,
	},
	{
		num: 2000,
	},
	{
		num: 5000,
	},
];

const DepositMethod = ({
	setDepositMethod,
	depositMethod,
	activeCurrency,
	setActiveCurrency,
	cardValue,
	setCardValue,
	activeExchanger,
	setActiveExchanger,
}) => {
	const cryptoImgs = crypto_currency.map(item => item.img).slice(0, 4);

	const handleSelectMethod = id => {
		setDepositMethod(id);
	};

	const handleInputChange = e => {
		let value = e.target.value.replace(/[^\d]/g, '');
		if (value) {
			value = Number(value).toLocaleString('uk-UA');
		}
		setCardValue(value);
	};

	const handleButtonClick = num => {
		const formattedValue = num.toLocaleString('uk-UA');
		setCardValue(formattedValue);
	};

	return (
		<div className='sm:p-[30px] p-[20px] bg-[#27313D] rounded-2xl w-full lg:w-[628px] xl:w-[56%]'>
			<h3 className='2xl:text-xl text-lg mb-6 font-semibold'>
				Select a deposit method
			</h3>

			<div className='flex lg:flex-row flex-col items-center gap-4 justify-between mb-[30px]'>
				<div
					id='crypto'
					onClick={() => handleSelectMethod('crypto')}
					className={`py-3 lg:w-1/2 w-full flex flex-col items-center justify-center gap-3 rounded-2xl bg-[#1F2832] border ${
						depositMethod === 'crypto'
							? 'border-[#FF614C]'
							: 'border-transparent'
					} cursor-pointer transition-colors duration-300`}
				>
					<h4 className='2xl:text-xl text-lg font-semibold'>Crypto</h4>
					<div className='flex items-center gap-1 text-xl font-semibold'>
						{cryptoImgs.map(item => (
							<img className='w-8 h-8' src={item} key={item} />
						))}{' '}
						+4
					</div>
				</div>
				<div
					id='card'
					onClick={() => handleSelectMethod('card')}
					className={`py-3 lg:w-1/2 w-full flex flex-col items-center justify-center gap-3 rounded-2xl  bg-[#1F2832] border ${
						depositMethod === 'card' ? 'border-[#FF614C]' : 'border-transparent'
					} cursor-pointer transition-colors duration-300`}
				>
					<h4 className='2xl:text-xl text-lg font-semibold'>Bank Card</h4>
					<img className='h-8' src={cards_img} />
				</div>
			</div>

			{depositMethod === 'crypto' ? (
				<>
					<div className='rounded-2xl bg-[#1f2832] py-4 pl-[17px] pr-0 mb-5'>
						<h3 className='2xl:text-xl text-lg mb-5 font-semibold'>
							Select crypto to deposit
						</h3>
						<div className='grid 2xl:grid-cols-4 grid-cols-2 lg:grid-cols-3 gap-3 max-h-[200px] overflow-auto referred_items pr-6'>
							{crypto_currency.map(item => {
								const isActive = activeCurrency.title === item.title;

								return (
									<div
										key={item.title}
										onClick={() => setActiveCurrency(item)}
										className={`rounded-xl cursor-pointer font-medium border py-4 bg-[#232C37] flex flex-col gap-2 items-center justify-center ${
											isActive ? 'border-[#FF614C]' : 'border-[#364250]'
										}`}
									>
										<img className='w-8 h-8' src={item.img} />
										<div className='md:text-sm sm:text-base text-sm flex 2xl:flex-nowrap flex-wrap justify-center items-center gap-1'>
											<span>{item.title}</span>
											<span> {item.full}</span>
										</div>
									</div>
								);
							})}
						</div>
					</div>
					<div className='rounded-2xl bg-[#1f2832] py-4 pl-[17px]'>
						<h3 className='2xl:text-xl text-lg mb-5 font-semibold'>
							Select exchanger
						</h3>
						<div className='grid 2xl:grid-cols-4 grid-cols-2 lg:grid-cols-3 gap-3 overflow-auto max-h-[200px] pr-6 referred_items'>
							{exchangers.map(item => {
								const isActive = activeExchanger?.title === item.title;

								return (
									<div
										key={item.title}
										onClick={() => setActiveExchanger(item)}
										className={`rounded-xl font-medium cursor-pointer border py-4 bg-[#232C37] flex flex-col gap-2 items-center justify-center ${
											isActive ? 'border-[#FF614C]' : 'border-[#364250]'
										}`}
									>
										<img className='w-8 h-8' src={item.img} />
										<div className='md:text-sm sm:text-base text-sm'>
											{item.title} {item.full}
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</>
			) : (
				<>
					<h3 className='2xl:text-xl sm:text-lg mb-3 font-semibold'>
						Enter the deposit amount to find out the size of the available
						deposit bonus.
					</h3>
					<div className='rounded-xl border p-1 border-[#364250] bg-[#232C37] flex items-center justify-between'>
						<div className='p-[11px] flex items-center gap-2 2xl:text-lg text-base w-full'>
							<span className='text-[#9CAEC3] font-medium'>$</span>
							<input
								value={cardValue}
								type='tel'
								maxLength={6}
								className='bg-transparent w-full'
								onChange={handleInputChange}
							/>
						</div>
						{cardValue && cardValue !== '0' ? (
							<div className='flex-shrink-0 rounded-[9px] sm:text-base text-[13px] deposit_bonus font-semibold h-[50px] px-3 sm:px-[15px] flex items-center justify-center w-fit'>
								BONUS +100$ + 50 free spins
							</div>
						) : null}
					</div>
					<ul className='xl:flex grid grid-cols-4 mt-8 items-center gap-2 justify-between'>
						{variables.map(item => {
							return (
								<li
									onClick={() => handleButtonClick(item.num)}
									className='flex relative group items-center justify-center rounded-xl cursor-pointer w-full hover:bg-[#FF614C] bg-[#333B47] h-[40px] gap-1'
									key={item.num}
								>
									{item.top && (
										<div className='absolute top-[-20px] bg-[#25CF30] font-bold text-sm rounded-[43px] flex items-center justify-center w-[50px] h-6'>
											TOP
										</div>
									)}
									<p className='text_shadow-red font-bold'>{item.num}</p>
									<span className='text-[#667282] group-hover:text-white flex-shrink-0'>
										$
									</span>
								</li>
							);
						})}
					</ul>
				</>
			)}
		</div>
	);
};

export default DepositMethod;
