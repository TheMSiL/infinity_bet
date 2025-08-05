import useAppContext from '../../../hooks/useAppContext';
import AffiliateNav from './AffiliateNav';

const referredItems = [
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '20.00',
	},
	{
		email: 'name2312321@gmail.com',
		date: '18 / 11 / 2023',
		earnings: '00.00',
	},
];

const AffiliateReferred = ({ activeAffiliate, setActiveAffiliate }) => {
	const { isAsideOpen } = useAppContext();
	return (
		<>
			<div className='grid xl:grid-cols-2  gap-8'>
				<AffiliateNav
					activeAffiliate={activeAffiliate}
					setActiveAffiliate={setActiveAffiliate}
				/>
			</div>
			<h4 className='mb-2 2xl:text-xl text-lg font-semibold'>Referred users</h4>
			<p className='text-[#97ACC5] font-medium 2xl:text-base text-sm mb-8'>
				Data can be updated for up to 24 hours
			</p>
			<div className='rounded-2xl bg-[#2A3440] mb-[35px] overflow-hidden'>
				<div
					className={` gap-2 py-5 px-5 xl:px-[30px] text-[#758AA3] 2xl:text-lg text-[13px] lg:text-[15px] xl:text-base font-semibold ${
						referredItems.length === 0
							? 'lg:grid flex justify-between grid-cols-3'
							: 'lg:grid lg:grid-cols-[2fr_1fr_0.5fr] flex items-center justify-between'
					}`}
				>
					<p
						className={
							referredItems.length === 0
								? ''
								: `lg:w-full ${
										isAsideOpen
											? 'sm:w-[100px]'
											: 'sm:w-[200px] w-[90px] 480:w-[120px]'
								  } overflow-hidden text-ellipsis`
						}
					>
						Email
					</p>
					<p>Activation date</p>
					<p>Earnings</p>
				</div>

				<>
					{referredItems.length === 0 ? (
						<div className='flex flex-col items-center justify-center gap-4 pt-[50px] pb-20'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='102'
								height='102'
								viewBox='0 0 102 102'
								fill='none'
							>
								<path
									d='M2.62207 99.3793C6.11477 102.872 11.8029 102.875 15.299 99.3793L38.459 76.2202C33.4301 72.8864 29.1136 68.5699 25.7799 63.5411L2.62207 86.7025C-0.874023 90.1985 -0.874023 95.8833 2.62207 99.3793Z'
									fill='#475668'
								/>
								<path
									d='M63.1523 17.9297C51.6193 17.9297 42.2343 27.3147 42.2343 38.8477C42.2343 50.3807 51.6193 59.7657 63.1523 59.7657C74.6853 59.7657 84.0703 50.3807 84.0703 38.8477C84.0703 27.3147 74.6853 17.9297 63.1523 17.9297ZM71.2416 42.7115C72.4088 43.8788 72.4088 45.7699 71.2416 46.9372C70.0744 48.1044 68.1832 48.1044 67.016 46.9372L63.1523 43.0733L59.2885 46.9372C58.1213 48.1044 56.2301 48.1044 55.0628 46.9372C53.8956 45.7699 53.8956 43.8788 55.0628 42.7115L58.9267 38.8477L55.0628 34.9838C53.8956 33.8166 53.8956 31.9254 55.0628 30.7582C56.2301 29.591 58.1213 29.591 59.2885 30.7582L63.1523 34.6221L67.0162 30.7582C68.1834 29.591 70.0746 29.591 71.2418 30.7582C72.409 31.9254 72.409 33.8166 71.2418 34.9838L67.378 38.8477L71.2416 42.7115Z'
									fill='#475668'
								/>
								<path
									d='M63.1523 0C41.7323 0 24.3046 17.4277 24.3046 38.8477C24.3046 60.2677 41.7323 77.6954 63.1523 77.6954C84.5723 77.6954 102 60.2677 102 38.8477C102 17.4277 84.5723 0 63.1523 0ZM63.1523 65.7422C48.3219 65.7422 36.2578 53.6781 36.2578 38.8477C36.2578 24.0172 48.3219 11.9531 63.1523 11.9531C77.9828 11.9531 90.0469 24.0172 90.0469 38.8477C90.0469 53.6781 77.9828 65.7422 63.1523 65.7422Z'
									fill='#475668'
								/>
							</svg>
							<p className='2xl:text-lg text-base font-semibold text-[#758AA3]'>
								No invited users found
							</p>
						</div>
					) : (
						<div className='flex flex-col max-h-[260px] overflow-auto referred_items'>
							{referredItems.map((item, index) => {
								const earningsValue = parseFloat(item.earnings);
								const earningsColor = earningsValue > 0 ? '#25CF30' : '#97ACC5';
								const earningsSign = earningsValue > 0 ? '+' : '';
								const bgColor =
									index % 2 === 0 ? 'bg-[#313D4B]' : 'bg-[#2C3847]';
								const borderRadius =
									index === referredItems.length - 1
										? 'rounded-br-[16px] rounded-b-[16px]'
										: '';

								return (
									<div
										className={`lg:grid flex items-center justify-between lg:grid-cols-[2fr_1fr_0.5fr] gap-2 py-3 px-5 xl:px-[30px] 2xl:text-lg text-[13px] lg:text-[15px] xl:text-base ${bgColor} ${borderRadius}`}
										key={index}
									>
										<p
											className={`lg:w-full sm:w-fit ${
												isAsideOpen
													? 'sm:w-[100px]'
													: 'sm:w-[200px] w-[90px] 480:w-[120px]'
											} overflow-hidden text-ellipsis`}
										>
											{item.email}
										</p>
										<p>{item.date}</p>
										<p style={{ color: earningsColor }}>
											<span className='w-[10px] inline-block'>
												{earningsSign}
											</span>
											{item.earnings}
										</p>
									</div>
								);
							})}
						</div>
					)}
				</>
			</div>
			<div
				className={`grid  gap-4 ${
					isAsideOpen ? 'lg:grid-cols-3' : 'lg:grid-cols-3'
				} `}
			>
				<div className='flex flex-col gap-3'>
					<p className='font-semibold 2xl:text-lg text-base'>
						Earnings per day
					</p>
					<div className='flex items-center justify-between p-[15px] bg-[#232C37] h-[46px] border border-[#364250] rounded-xl'>
						<p className='text-[#9CAEC3]  2xl:text-lg text-base font-medium'>
							0
						</p>
						<span className='font-semibold  2xl:text-lg text-base text-[#FF614C]'>
							$
						</span>
					</div>
				</div>
				<div className='flex flex-col gap-3'>
					<p className='font-semibold 2xl:text-lg text-base'>
						Earnings per week
					</p>
					<div className='flex items-center justify-between p-[15px] bg-[#232C37] h-[46px] border border-[#364250] rounded-xl'>
						<p className='text-[#9CAEC3]  2xl:text-lg text-base font-medium'>
							0
						</p>
						<span className='font-semibold  2xl:text-lg text-base text-[#FF614C]'>
							$
						</span>
					</div>
				</div>
				<div className='flex flex-col gap-3'>
					<p className='font-semibold 2xl:text-lg text-base'>
						Earnings for all time
					</p>
					<div className='flex items-center justify-between p-[15px] bg-[#232C37] h-[46px] border border-[#364250] rounded-xl'>
						<p className='text-[#9CAEC3]  2xl:text-lg text-base font-medium'>
							0
						</p>
						<span className='font-semibold  2xl:text-lg text-base text-[#FF614C]'>
							$
						</span>
					</div>
				</div>
			</div>
		</>
	);
};

export default AffiliateReferred;
