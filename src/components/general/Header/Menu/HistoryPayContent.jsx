const history_pay = [
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
	{
		amount: '100$',
		type: 'Visa',
		date: 'Sun Nov 17 2024',
		time: '21:32',
		status: 'active',
	},
];

const HistoryPayContent = () => {
	return (
		<>
			<h4 className='text-xl font-semibold mb-5 '>
				История пополнений и вывода
			</h4>
			<div className='overflow-auto history_height'>
				<div className='grid sticky top-[-1px] bg-[#3A4351] text-xs 480:text-sm grid-cols-4 text-center text-[#94A0B1] justify-items-center py-3 border-b border-b-[#434E5F]'>
					<p>Сумма</p>
					<p>Время</p>
					<p>Метод оплаты</p>
					<p>Статус</p>
				</div>
				<div className='grid text-xs 480:text-sm text-center justify-items-center max-h-full overflow-auto'>
					{history_pay.map((item, index) => {
						return (
							<div
								className=' grid grid-cols-4 items-center py-[10px] border-b border-b-[#434E5F]'
								key={index}
							>
								<p>{item.amount}</p>
								<p className='flex flex-col gap-1'>
									<span>{item.date}</span>
									<span>{item.time}</span>
								</p>
								<p>{item.type}</p>
								<p>{item.status === 'active' && 'Активно'}</p>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
};

export default HistoryPayContent;
