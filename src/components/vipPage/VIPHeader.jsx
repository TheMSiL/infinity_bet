import coins from '../../assets/VIP/coins.png';
import main_img from '../../assets/VIP/vip_img.png';
import useAppContext from '../../hooks/useAppContext';

const VIPHeader = () => {
	const { isAsideOpen } = useAppContext();
	return (
		<div
			className={`my-[30px] relative rounded-2xl  ${
				isAsideOpen
					? 'h-[420px] 2xl:h-[200px] bg-gradient-to-r from-[#ce9f38] to-[#ceab38]'
					: 'xl:h-[192px] 2xl:h-[200px] h-[420px] bg-[#CEA538] xl:bg-gradient-to-r from-[#ce9f38] to-[#ceab38]'
			}`}
		>
			<div
				className={`flex flex-col h-[192px] gap-4 xl:pl-[17%] relative z-10 ${
					isAsideOpen
						? '2xl:text-4xl pl-[30px] pr-5 sm:pr-[30px] text-3xl font-semibold mt-[220px] xl:mt-0'
						: 'lg:pl-[120px] pl-5 sm:pl-[30px] sm:pr-[30px] pr-5 mt-[220px] lg:mt-0'
				}`}
			>
				<h2 className='2xl:text-4xl mt-[40px] text-3xl font-semibold'>
					Welcome to VIP Club
				</h2>
				<p
					className={`2xl:text-base text-sm font-medium ${
						isAsideOpen
							? 'xl:max-w-[480px] 2xl:max-w-[600px] max-w-[500px]'
							: 'xl:max-w-[680px] max-w-[450px]'
					}`}
				>
					Upgrade to the VIP Club to get additional bonuses and extend limits:
					from daily rakeback to exclusive prizes with Demotopg’s partners.
				</p>
			</div>
			<img
				src={coins}
				className='absolute left-0 md:left-[-35px] xl:left-3 z-10 top-[-10px] sm:top-[-25px]'
			/>
			<img
				src={main_img}
				className={`absolute object-cover rounded-2xl 2xl:h-full ${
					isAsideOpen ? 'h-[192px] top-[0px]' : 'lg:h-full h-[212px] top-0'
				} right-0 `}
			/>
		</div>
	);
};

export default VIPHeader;
