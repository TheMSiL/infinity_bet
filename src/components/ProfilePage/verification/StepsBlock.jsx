const StepsBlock = ({ step, steps }) => {
	return (
		<div className='xl:p-[30px] p-5 rounded-2xl 2xl:min-w-[35%] min-w-[200px] xl:min-w-[300px] flex-shrink-0 bg-[#27313D]'>
			{steps.map((item, index) => {
				const isActive = step === item.num;
				const isFinalStep = step === 5 && item.num === 4;

				return (
					<div key={item.text}>
						<div className='flex items-center gap-3 p-2 rounded-md'>
							<div
								className={`2xl:w-8 2xl:h-8 w-6 h-6 font-semibold flex items-center justify-center ${
									isActive && item.num !== 5
										? 'bg-[#FF614C] text-white'
										: 'bg-[#323D4A]'
								} rounded-md`}
							>
								<span
									className={isActive && item.num === 5 ? 'text-[#FF614C]' : ''}
								>
									0{item.num}
								</span>
							</div>
							<p className='font-semibold'>{item.text}</p>
						</div>
						{index !== steps.length - 1 && (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='4'
								height='28'
								viewBox='0 0 4 28'
								fill='none'
								className='block my-3 ml-5'
							>
								<circle
									cx='2'
									cy='2'
									r='2'
									fill={isActive || isFinalStep ? '#FF614C' : '#3A4757'}
								/>
								<circle
									cx='2'
									cy='14'
									r='2'
									fill={isActive || isFinalStep ? '#FF614C' : '#3A4757'}
									opacity={isActive || isFinalStep ? '0.8' : '1'}
								/>
								<circle
									cx='2'
									cy='26'
									r='2'
									fill={isActive || isFinalStep ? '#FF614C' : '#3A4757'}
									opacity={isActive || isFinalStep ? '0.2' : '1'}
								/>
							</svg>
						)}
					</div>
				);
			})}
		</div>
	);
};

export default StepsBlock;
