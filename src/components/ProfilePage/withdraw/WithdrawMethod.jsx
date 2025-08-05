import cards_img from '../../../assets/cards.svg';
import { crypto_currency } from '../../../data';

const WithdrawMethod = ({
	setDepositMethod,
	depositMethod,
	activeCurrency,
	setActiveCurrency,
}) => {
	const cryptoImgs = crypto_currency.map(item => item.img).slice(0, 4);

	const handleSelectMethod = id => {
		setDepositMethod(id);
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
					className={`py-3 w-full lg:w-1/2 flex flex-col items-center justify-center gap-3 rounded-2xl bg-[#1F2832] border ${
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
					className={`py-3 w-full lg:w-1/2 flex flex-col items-center justify-center gap-3 rounded-2xl  bg-[#1F2832] border ${
						depositMethod === 'card' ? 'border-[#FF614C]' : 'border-transparent'
					} cursor-pointer transition-colors duration-300`}
				>
					<h4 className='2xl:text-xl text-lg font-semibold'>Bank Card</h4>
					<img className='h-8' src={cards_img} />
				</div>
			</div>

			{depositMethod === 'crypto' ? (
				<>
					<div className='rounded-2xl bg-[#1f2832] py-4 pl-[17px]  mb-5'>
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
				</>
			) : (
				<></>
			)}
		</div>
	);
};

export default WithdrawMethod;
