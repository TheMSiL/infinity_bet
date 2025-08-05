import useAppContext from '../../hooks/useAppContext';

const HaveQuestion = () => {
	const { isAsideOpen } = useAppContext();
	return (
		<div className='p-5 xl:p-[30px] rounded-2xl border border-[#435265]'>
			<h4 className='font-semibold mb-3 text-xl xl:text-2xl'>
				Do you have a question?
			</h4>
			<div className='flex md:flex-row flex-col md:items-center justify-between gap-3'>
				<p className='font-medium lg:text-base text-base md:text-sm'>
					Write us and our support team will help you
				</p>
			<a
				className='flex group items-center font-semibold w-[170px] flex-shrink-0 red_button h-12 gap-2 justify-center'
				href='#'
			>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='16'
					height='16'
					viewBox='0 0 16 16'
					fill='none'
					className='fill-white group-hover:fill-[#FF614C]'
				>
					<path d='M0 16V1.6C0 1.16 0.1568 0.783467 0.4704 0.4704C0.784 0.157333 1.16053 0.000533333 1.6 0H14.4C14.84 0 15.2168 0.1568 15.5304 0.4704C15.844 0.784 16.0005 1.16053 16 1.6V11.2C16 11.64 15.8435 12.0168 15.5304 12.3304C15.2173 12.644 14.8405 12.8005 14.4 12.8H3.2L0 16ZM3.2 9.6H9.6V8H3.2V9.6ZM3.2 7.2H12.8V5.6H3.2V7.2ZM3.2 4.8H12.8V3.2H3.2V4.8Z' />
				</svg>
				<span>Live support</span>
			</a>
			</div>
		</div>
	);
};

export default HaveQuestion;
