const AffiliateNav = ({ activeAffiliate, setActiveAffiliate }) => {
	return (
		<div className='480:bg-[#27313D] bg-[#212A35] grid grid-cols-2 gap-2 items-center justify-items-center p-1 rounded-2xl mb-5'>
			<div
				onClick={() => setActiveAffiliate('overview')}
				className={`rounded-2xl cursor-pointer text-center w-full py-3 border border-transparent font-semibold transition-colors ${
					activeAffiliate === 'overview'
						? 'bg-[#25CF30] text-white'
						: 'bg-[#212A35] 480:bg-[#27313D] text-[#97ACC5] hover:border-[#25CF30] hover:text-white'
				}`}
			>
				Overview
			</div>
			<div
				onClick={() => setActiveAffiliate('referred')}
				className={`rounded-2xl cursor-pointer text-center w-full py-3 border border-transparent font-semibold transition-colors ${
					activeAffiliate === 'referred'
						? 'bg-[#25CF30] text-white'
						: 'bg-[#212A35] 480:bg-[#27313D] text-[#97ACC5] hover:border-[#25CF30] hover:text-white'
				}`}
			>
				Referred users
			</div>
		</div>
	);
};

export default AffiliateNav;
