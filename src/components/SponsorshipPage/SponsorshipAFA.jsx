import afa from '../../assets/afa/afa.webp';
import afa_1 from '../../assets/afa/afa_1.webp';
import afa_2 from '../../assets/afa/afa_2.webp';

const SponsorshipAFA = () => {
	return (
		<>
			<div className='flex lg:flex-row flex-col items-center gap-4 lg:gap-8 mb-6 xl:mb-12'>
				<img
					className='xl:max-w-full sm:h-full h-[180px] max-w-[250px]'
					src={afa}
				/>
				<div className='flex flex-col gap-4'>
					<h2 className='2xl:text-[48px] leading-normal text-3xl xl:text-4xl font-semibold'>
						Argentina National <br /> Football Team
					</h2>
					<p className='text-xl xl:text-2xl font-medium'>
						Official Betting Partner
					</p>
					<p className='text-[#758AA3] xl:text-base 480:text-sm text-xs font-medium'>
						In 2022, we proudly expanded our partnership with the Argentina
						Football Association (AFA), strengthening our presence in one of the
						world's most passionate football markets. As a key player in the
						sports industry, AFA continues to attract millions of football fans
						across the globe, with a particularly strong following in Argentina
						and Latin America. This strategic collaboration reflects our
						commitment to supporting and promoting football, and it further
						cements our role in bringing innovative betting solutions to the
						international sports community.
					</p>
				</div>
			</div>
			<div className='grid lg:grid-cols-2 gap-8 mb-6 xl:mb-12'>
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Official AFA Sponsor
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Cecilieslemming is now an official sponsor of the Argentine Football
						Association (AFA). This partnership with one of the most important
						soccer associations in the world opens up new perspectives for
						Cecilieslemming players and AFA fans. The two communities are now
						more connected than ever.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						The development of technology and sports is truly impressive,
						opening new horizons for those who believe in the future of both
						fields. Today, technology serves as a bridge for the communities of
						igaming and sports, offering convenience and confidence.
						Cecilieslemming's recent partnership with the AFA is a prime example
						of how these two fields can come together to provide a better
						experience for sports fans. We are entering a new era of sports
						where physical and digital sports are merging.
					</p>
				</div>
				<img className='rounded-2xl' src={afa_1} />
			</div>
			<div className='grid lg:grid-cols-2 gap-8'>
				<img className=' rounded-2xl' src={afa_2} />
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						What can the fans expect?
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Fans can look forward to Cecilieslemming showing strong support for
						AFA in the upcoming period and cheering them on during their
						matches! The next few months promise to be thrilling and rewarding
						for both the Cecilieslemming and AFA communities. Cecilieslemming
						enthusiasts will have the chance to participate in numerous events
						and win exclusive signed memorabilia from legendary players like
						Lionel Messi, Paulo Dybala, Angel Di Maria, and other renowned
						Argentine stars! Exciting opportunities are on the horizon. Don’t
						miss out on your chance to be part of a community that is making a
						significant impact. Together, let’s transform the world of iGaming!
					</p>
				</div>
			</div>
		</>
	);
};

export default SponsorshipAFA;
