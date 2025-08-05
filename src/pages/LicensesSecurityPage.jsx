import licenses_1 from '../assets/licences_1.svg';
import licenses_2 from '../assets/licences_2.svg';
import HaveQuestions from '../components/general/HaveQuestion';
import FooterBlock from '../components/MainPage/Footer/FooterBlock';
import useAppContext from '../hooks/useAppContext';

const items = [
	{
		img: licenses_1,
		text: 'Demotopg is owned and operated by Medium Rare, N.V. (hereinafter "Demotopg", "We" or "Us"), a company with head office at Korporaalweg 10, Willemstad, Curaçao. Demotopg is licensed and regulated by the Government of Curaçao under the gaming license 048/JAZ2021-027 issued to Antillephone. Some credit card payment processing are andled by its wholly owned subsidiary, Medium Rare Limited.',
		title: 'Curaçao',
	},
	{
		img: licenses_2,
		text: 'Demotopg is proud to be one of the first decentralized crypto casinos to be licensed by the Crypto Gambling Foundation. This license confirms that our casino meets the highest standards of security, integrity and transparency in the cryptocurrency gambling industry. We are committed to providing our users with the best gaming experience by ensuring that all transactions are secure and fair. Through our partnership with the Crypto Gambling Foundation, we continue to implement cutting-edge technology and adhere to best practices to provide our players with a safe and exciting gaming experience. With Demotopg, you can rest assured that your gaming time will not only be exciting, but also protected.',
		title: 'Crypto Gambling',
	},
	{
		img: licenses_1,
		text: 'Demotopg is owned and operated by Medium Rare, N.V. (hereinafter "Demotopg", "We" or "Us"), a company with head office at Korporaalweg 10, Willemstad, Curaçao. Demotopg is licensed and regulated by the Government of Curaçao under the gaming license 048/JAZ2021-027 issued to Antillephone. Some credit card payment processing are andled by its wholly owned subsidiary, Medium Rare Limited.',
		title: 'Curaçao',
	},
	{
		img: licenses_2,
		text: 'Demotopg is proud to be one of the first decentralized crypto casinos to be licensed by the Crypto Gambling Foundation. This license confirms that our casino meets the highest standards of security, integrity and transparency in the cryptocurrency gambling industry. We are committed to providing our users with the best gaming experience by ensuring that all transactions are secure and fair. Through our partnership with the Crypto Gambling Foundation, we continue to implement cutting-edge technology and adhere to best practices to provide our players with a safe and exciting gaming experience. With Demotopg, you can rest assured that your gaming time will not only be exciting, but also protected.',
		title: 'Crypto Gambling',
	},
];

const LicensesSecurityPage = () => {
	const { isAsideOpen } = useAppContext();
	return (
		<div
			className={`main_home flex flex-col justify-between h-full ${
				isAsideOpen
					? 'md:max-w-[calc(100%-355px)] max-w-full'
					: 'md:max-w-[calc(100%-80px)] max-w-full'
			} transition-all duration-300`}
		>
			<div className='p-5 xl:p-[30px] mt-[30px] mb-5 font-poppins rounded-2xl licenses_bg flex flex-col items-center gap-4'>
				<h3 className='2xl:text-[26px] text-2xl font-semibold'>
					Licenses & Security
				</h3>
				<p className='font-medium xl:text-base 480:text-sm text-xs max-w-[710px] text-center'>
					Demotopg.com values your right to privacy of your data, security of
					your funds and transparency of the gaming process. That is why we have
					all the necessary licences as a sign of quality.
				</p>
			</div>
			<div className='rounded-2xl flex flex-col gap-6 bg-[#212A35] p-5 xl:p-[30px] mb-6'>
				{items.map((item, index) => {
					return (
						<div
							key={index}
							className={`flex flex-col gap-6 ${
								index !== items.length - 1
									? 'border-b pb-6 border-b-[#435265]'
									: ''
							}`}
						>
							<div className='flex items-center gap-6'>
								<img src={item.img} />
								<h4 className='font-semibold text-2xl'>{item.title}</h4>
							</div>
							<p className='font-medium xl:text-base 480:text-sm text-xs text-[#758AA3]'>
								{item.text}
							</p>
						</div>
					);
				})}
			</div>
			<HaveQuestions />
			<FooterBlock />
		</div>
	);
};

export default LicensesSecurityPage;
