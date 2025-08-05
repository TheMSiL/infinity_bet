const HistoryNav = ({ activeHistory, setActiveHistory }) => {
	return (
		<div className='bg-[#27313D] grid grid-cols-2 max-w-[500px] text-sm lg:text-base gap-2 items-center justify-items-center p-1 rounded-2xl mb-5'>
			<div
				onClick={() => setActiveHistory('deposits')}
				className={`rounded-2xl cursor-pointer text-center w-full py-3 border border-transparent font-semibold transition-colors ${
					activeHistory === 'deposits'
						? 'bg-[#25CF30] text-white'
						: 'bg-[#27313D] text-[#97ACC5] hover:border-[#25CF30] hover:text-white'
				}`}
			>
				Deposits <span className='inline'>History</span>
			</div>
			<div
				onClick={() => setActiveHistory('withdrawals')}
				className={`rounded-2xl cursor-pointer text-center w-full py-3 border border-transparent font-semibold transition-colors ${
					activeHistory === 'withdrawals'
						? 'bg-[#25CF30] text-white'
						: 'bg-[#27313D] text-[#97ACC5] hover:border-[#25CF30] hover:text-white'
				}`}
			>
				Withdrawals <span className='inline'>History</span>
			</div>
		</div>
	);
};

export default HistoryNav;
