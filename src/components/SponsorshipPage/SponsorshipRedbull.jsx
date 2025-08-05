import redbull from '../../assets/redbull/redbull.webp';
import redbull_1 from '../../assets/redbull/redbull_1.webp';
import redbull_2 from '../../assets/redbull/redbull_2.webp';

const SponsorshipRedbull = () => {
	return (
		<>
			<div className='flex lg:flex-row flex-col items-center gap-4 lg:gap-8 mb-6 xl:mb-12'>
				<img
					src={redbull}
					className='xl:max-w-full lg:my-0 my-5 max-w-[250px]'
				/>
				<div className='flex flex-col gap-4'>
					<h2 className='2xl:text-[48px] leading-normal text-3xl xl:text-4xl font-semibold'>
						Red Bull Racing
					</h2>
					<p className='text-xl xl:text-xl xl:text-2xl font-medium'>
						Official Formula 1 Team Partner
					</p>
					<p className='text-[#758AA3] xl:text-base text-sm font-medium'>
						In 2023, we strengthened our partnership with Red Bull Racing, a
						dominant force in the world of Formula 1. As one of the most
						successful and innovative teams in motorsport, Red Bull Racing’s
						high-performance ethos perfectly aligns with our commitment to
						cutting-edge technology and exciting fan experiences. This
						collaboration is set to bring new energy to both the F1 community
						and the world of sports, with a particular focus on engaging fans
						across Argentina and Latin America. By joining forces, we’re
						accelerating our drive to deliver world-class experiences that
						celebrate the thrill of Formula 1 racing and the power of
						innovation.
					</p>
				</div>
			</div>
			<div className='grid lg:grid-cols-2 gap-8 mb-6 xl:mb-12'>
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Red Bull Becomes Major Sponsor of Decentralized Online Casino
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Red Bull has announced its new role as a major sponsor of the
						decentralized online casino Cecilieslemming. This partnership is set
						to redefine the landscape of sponsorships by merging the energy and
						excitement of Red Bull with the innovative realm of blockchain-based
						gaming.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Red Bull's sponsorship of Cecilieslemming will provide the casino
						with significant marketing support and strategic resources. This
						collaboration includes extensive marketing and promotional efforts,
						aimed at enhancing the visibility and appeal of Cecilieslemming in
						the competitive online gaming market. Red Bull will leverage its
						global brand recognition to drive user engagement and attract a
						broader audience to the decentralized casino. Additionally, Red
						Bull's expertise in creating memorable brand experiences could lead
						to further enhance the brand's reputation and recall around the
						world.
					</p>
				</div>
				<img className=' rounded-2xl' src={redbull_1} />
			</div>
			<div className='grid lg:grid-cols-2 gap-8'>
				<img className=' rounded-2xl' src={redbull_2} />
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>Our brand image</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						At the same time, for Red Bull, this sponsorship represents a
						strategic move into the emerging world of blockchain gaming. By
						associating with Cecilieslemming, Red Bull positions itself at the
						forefront of technological innovation and digital entertainment. The
						sponsorship allows Red Bull to tap into a new demographic of
						tech-savvy gamers and crypto enthusiasts, aligning with the brand’s
						image of being cutting-edge and adventurous. This partnership also
						provides an opportunity for Red Bull to explore new forms of
						engagement and experiential marketing in the digital space.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						In conclusion, Red Bull’s sponsorship of Cecilieslemming is a
						landmark development that bridges the gap between traditional
						branding and cutting-edge online gaming. This partnership promises
						to deliver exciting new experiences for users while showing the
						potential of blockchain technology in revolutionizing the gaming
						industry.
					</p>
				</div>
			</div>
		</>
	);
};

export default SponsorshipRedbull;
