const lastGamesItems = [
	{
		id: 1,
		user: 'chama_pereira777@gmail.com',
		rate: '10000.00',
		game: 'Coinflip',
		res: '1900.40',
	},
	{
		id: 2,
		user: 'chama_pereira777@gmail.com',
		rate: '15.00',
		game: 'Coinflip',
		res: '0.00',
	},
	{
		id: 3,
		user: 'chama_pereira777@gmail.com',
		rate: '40.00',
		game: 'Coinflip',
		res: '49.40',
	},
	{
		id: 4,
		user: 'chama_pereira777@gmail.com',
		rate: '10.00',
		game: 'Coinflip',
		res: '00.00',
	},
	{
		id: 5,
		user: 'chama_pereira777@gmail.com',
		rate: '10.00',
		game: 'Coinflip',
		res: '19.40',
	},
	{
		id: 6,
		user: 'chama_pereira777@gmail.com',
		rate: '15.00',
		game: 'Coinflip',
		res: '19.40',
	},
	{
		id: 7,
		user: 'chama_pereira777@gmail.com',
		rate: '10.00',
		game: 'Coinflip',
		res: '00.00',
	},
];

const formatAmount = amount => {
	const [integer, decimal] = amount.split('.');
	return (
		<div className='font-medium'>
			<span className='text-white'>{integer}</span>
			<span className='text-[#485565]'>.{decimal}</span>
		</div>
	);
};

const LastGames = () => {
	return (
		<div className='rounded-2xl overflow-auto max-h-[450px] lg:max-h-[360px] 2xl:text-lg text-base referred_items'>
			{lastGamesItems.map((item, index) => {
				const isZeroRes = item.res === '00.00';
				const colorClass = isZeroRes ? 'text-[#FF614C]' : 'text-[#25CF30]';
				const bgColor = index % 2 === 0 ? 'bg-[#27313E]' : 'bg-[#2E3946]'; // Чередование фона

				return (
					<div
						className={`grid 2xl:grid-cols-[2fr_1fr_2fr_1fr] gap-2 grid-cols-[2fr_1fr_1fr_1fr] lg:grid-cols-[3fr_1fr_1fr_1fr] lg:text-base text-xs sm:text-sm py-4 px-4 sm:px-7 ${bgColor}`}
						key={item.id}
					>
						<p className='font-medium max-w-[150px] md:max-w-[200px] lg:max-w-[250px] overflow-hidden text-ellipsis'>
							{item.user}
						</p>
						<div>{formatAmount(item.rate)}</div>
						<p className='font-medium'>{item.game}</p>
						<div className='font-medium'>
							<span className={colorClass}>${item.res.split('.')[0]}</span>
							<span className='text-[#485565]'>.{item.res.split('.')[1]}</span>
						</div>
					</div>
				);
			})}
		</div>
	);
};

export default LastGames;
