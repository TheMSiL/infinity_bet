import ufc_1 from '../../assets/ufc/ufc_1.png';
import ufc_2 from '../../assets/ufc/ufc_2.jpg';

const SponsorshipUFC = () => {
	return (
		<>
			<div className='flex lg:flex-row flex-col items-center gap-4 lg:gap-8 mb-6 xl:mb-12'>
				<div className='rounded-2xl mt-5 sm:mt-0 xl:px-10 px-5 py-10 xl:py-20 bg-white flex items-center justify-center'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='134'
						height='46'
						viewBox='0 0 134 46'
						fill='none'
					>
						<g clipPath='url(#clip0_549_19896)'>
							<path
								d='M10.3058 0.565313H27.4167L18.4377 31.0397C17.8075 33.1775 19.1446 34.9408 21.3475 34.9408C23.5512 34.9408 25.8195 33.1775 26.449 31.0397L35.4281 0.565313L50.6011 0.564941L40.2335 39.521C39.3184 42.9573 35.6822 45.7698 32.1526 45.7698H5.90113C1.70661 45.7698 -0.835902 42.4284 0.251338 38.3425L10.3058 0.565313Z'
								fill='#D20A0A'
							/>
							<path
								d='M69.6335 17.2114V17.2118H87.2046L84.0128 27.7634H66.4356L61.5561 45.7698H45.0371L53.1144 17.2114H69.6335Z'
								fill='#D20A0A'
							/>
							<path
								d='M103.821 0.10791H126.168C129.436 0.10791 134.985 2.75163 133.85 6.95587L133.402 8.61116H113.461C112.437 8.61116 111.371 9.44024 111.094 10.453L104.897 33.1067C104.62 34.1197 105.231 34.9483 106.256 34.9483H126.287L124.835 40.3239C123.994 43.4382 120.679 46.0001 117.412 46.0001H93.8209C89.6629 46.0001 87.1084 42.7499 88.1447 38.7788L96.8453 5.44094C97.6107 2.50744 100.75 0.10791 103.821 0.10791Z'
								fill='#D20A0A'
							/>
							<path
								d='M88.9672 11.0534H71.4321L71.4233 11.0839H54.9043L58.0825 0C69.4321 0 80.7819 0 92.1307 0L88.9672 11.0534Z'
								fill='#D20A0A'
							/>
						</g>
						<defs>
							<clipPath id='clip0_549_19896'>
								<rect width='134' height='46' fill='white' />
							</clipPath>
						</defs>
					</svg>
				</div>
				<div className='flex flex-col gap-4'>
					<h2 className='2xl:text-[48px] leading-normal text-3xl xl:text-4xl font-semibold'>
						UFC
					</h2>
					<p className='text-xl xl:text-2xl font-medium'>
						Official Betting Partner
					</p>
					<p className='text-[#758AA3] xl:text-base 480:text-sm text-xs font-medium'>
						In 2022, we expanded our ground-breaking partnership with the
						Ultimate Fighting Championship (UFC) to include Brazil, the
						organization's second largest territory and a key MMA-loving market
						and France, Poland and Portugal as Demotopg continues to grow. UFC
						has an estimated 34 million fans only in Brazil, so it was a natural
						fit to add this and other territories to our partnership.
					</p>
				</div>
			</div>
			<div className='grid lg:grid-cols-2 gap-8 mb-6 xl:mb-12'>
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Taking Over the Game
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						We are committed to providing the best online gambling experiences
						to our community. We believe that strong partnerships like this one
						not only enhance our standing in the industry but also allow us to
						lead.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Nicholas Smith, UFC Vice President Global Partnerships, said “France
						is an incredibly important market for the UFC. Throughout the
						company’s hard work to have the sport of MMA recognized, one of our
						main objectives was to create impactful and meaningful partnerships
						with local organisations. We are looking forward to working
						alongside Demotopg to enhance our fans online gambling experience
						and bring some exciting activations to our upcoming event in Paris.
					</p>
				</div>
				<img className='rounded-2xl' src={ufc_1} />
			</div>
			<div className='grid lg:grid-cols-2 gap-8 '>
				<img className='rounded-2xl' src={ufc_2} />
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Far-Reaching Collaboration
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						“Infinity Bet has been a great partner in the past years, and we’re
						thrilled to continue the relationship,” UFC Vice President of Global
						Partnerships Nick Smith. <br /> “With casinos betting becoming more
						widely accessible, we have added Brazil, a very important emerging
						gaming market, to a far-reaching collaboration. We look forward to
						working with Infinity Bet to continue to offer a unique way for fans
						to experience incredible quality games and seamlessly transparent
						gameplay through Infinity Bet’s innovative and emerging gaming
						platform.”
					</p>
				</div>
			</div>
		</>
	);
};

export default SponsorshipUFC;
