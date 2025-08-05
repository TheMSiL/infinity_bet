const history_bonus = [
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
	{
		name: '10$-50$ (100% + 100 FS)',
		amount: '100$',
		date: 'Sun Nov 17 2024',
		status: 'active',
	},
];

const HistoryBonusContent = () => {
	return (
		<>
			<h4 className='text-xl font-semibold mb-5'>История бонусов</h4>
			<div className='overflow-auto history_height'>
				<div className='grid sticky top-[-1px] bg-[#3A4351] text-xs 480:text-sm grid-cols-4 text-center text-[#94A0B1] justify-items-center py-3 border-b border-b-[#434E5F]'>
					<p>Название</p>
					<p>Сумма бонуса</p>
					<p>Дата</p>
					<p>Статус</p>
				</div>
				<div className='grid text-xs 480:text-sm text-center justify-items-center max-h-full overflow-auto'>
					{history_bonus.map((item, index) => {
						return (
							<div
								className=' grid grid-cols-4 items-center py-[10px] border-b border-b-[#434E5F]'
								key={index}
							>
								<p>{item.name}</p>
								<p>{item.amount}</p>
								<p>{item.date}</p>
								<p>{item.status === 'active' && 'Активно'}</p>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
};

export default HistoryBonusContent;
