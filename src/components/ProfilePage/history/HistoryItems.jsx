import { useEffect, useState } from 'react';
import useAppContext from '../../../hooks/useAppContext';

const depositItems = [
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
];

const withdrawalsItems = [
	{
		currency: 'Bank card',
		amount: '25012.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '212.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Fail',
		date: '18 / 11 / 2023',
	},
	{
		currency: 'Bank card',
		amount: '2512.22',
		status: 'Complete',
		date: '18 / 11 / 2023',
	},
];

const HistoryItems = ({ activeHistory }) => {
	const [items, setItems] = useState([]);

	const { isAsideOpen } = useAppContext();

	useEffect(() => {
		if (activeHistory === 'deposits') {
			setItems(depositItems);
		} else {
			setItems(withdrawalsItems);
		}
	}, [activeHistory]);

	return (
		<div className={`bg-[#2A3440] rounded-2xl overflow-hidden`}>
			<div className='grid grid-cols-4 text-[#758AA3] font-semibold py-[20px] px-3 480:px-5 lg:px-[30px] 2xl:text-lg text-xs 480:text-sm lg:text-base'>
				<p>Currency</p>
				<p>Amount</p>
				<p>Status</p>
				<p>Date</p>
			</div>
			<div className='flex flex-col max-h-[260px] overflow-auto referred_items'>
				{items.map((item, index) => {
					const statusColor =
						item.status === 'Complete' ? '#25CF30' : '#FF614C';

					const bgColor = index % 2 === 0 ? 'bg-[#313D4B]' : 'bg-[#2C3847]';
					const borderRadius =
						index === items.length - 1
							? 'rounded-br-[16px] rounded-b-[16px]'
							: '';

					return (
						<div
							className={`grid grid-cols-4 py-3 px-3 480:px-5 lg:px-[30px] 2xl:text-lg text-xs 480:text-sm lg:text-base ${bgColor} ${borderRadius}`}
							key={index}
						>
							{['currency', 'amount', 'status', 'date'].map(key => (
								<p
									key={key}
									className={isAsideOpen ? 'md:text-[13px] lg:text-base' : ''}
									style={key === 'status' ? { color: statusColor } : undefined}
								>
									{key === 'amount' ? `$${item[key]}` : item[key]}
								</p>
							))}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default HistoryItems;
