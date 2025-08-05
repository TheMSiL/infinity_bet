import bitget from '../../assets/bitget/bitget.webp';
import bitget_1 from '../../assets/bitget/bitget_1.png';
import bitget_2 from '../../assets/bitget/bitget_2.png';

const SponsorshipBitget = () => {
	return (
		<>
			<div className='flex lg:flex-row flex-col items-center gap-4 lg:gap-8 mb-6 xl:mb-12'>
				<img className='xl:max-w-full max-w-[250px] lg:mt-0 mt-5' src={bitget} />
				<div className='flex flex-col gap-4'>
					<h2 className='2xl:text-[48px] leading-normal text-3xl xl:text-4xl font-semibold'>
						Bitget
					</h2>
					<p className='text-xl xl:text-2xl font-medium'>
						Official Crypto Exchange Partner
					</p>
					<p className='text-[#758AA3] xl:text-base 480:text-sm text-xs font-medium'>
						In 2023, we proudly expanded our partnership with the Argentina
						Football Association (AFA), solidifying our presence in the
						fast-growing world of cryptocurrency and sports. Bitget, a leading
						global crypto exchange, has always been at the forefront of
						innovation, and this partnership marks a key step in connecting the
						world of digital finance with the global passion for football. AFA’s
						massive fanbase, especially in Argentina and Latin America, provides
						the perfect platform to introduce cryptocurrency solutions to new
						audiences. This collaboration reflects our commitment to bridging
						the gap between traditional sports and the future of finance, making
						Bitget a key player in the evolution of both industries.
					</p>
				</div>
			</div>
			<div className='grid lg:grid-cols-2 gap-8 mb-6 xl:mb-12'>
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Bitget Partners with Leading Blockchain Gaming Platform
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Bitget, one of the world's leading cryptocurrency exchanges, has
						announced its strategic partnership with the decentralized gaming
						platform, Cecilieslemming. This groundbreaking collaboration is set
						to enhance the intersection of crypto trading and online gaming,
						tapping into the growing demand for blockchain-based entertainment.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						With this partnership, Bitget will support Cecilieslemming with
						critical liquidity solutions and integration of cutting-edge
						cryptocurrency tools, enabling players to seamlessly engage in
						blockchain-based gaming. The collaboration will help expand the use
						of crypto payments within the gaming ecosystem and attract a new
						generation of players who value the transparency and security
						offered by blockchain technology.
					</p>
				</div>
				<img className='rounded-2xl' src={bitget_1} />
			</div>
			<div className='grid lg:grid-cols-2 gap-8'>
				<img className=' rounded-2xl' src={bitget_2} />
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						Empowering the Future of Blockchain Gaming
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						For Bitget, this sponsorship represents a forward-thinking move into
						the rapidly evolving world of digital entertainment and blockchain
						gaming. By partnering with Cecilieslemming, Bitget positioned itself
						as a leader in integrating cryptocurrency with emerging gaming
						technologies. This strategic alliance gives Bitget an opportunity to
						tap into a new community of players and crypto entusiasts,
						reinforcing the brand's commitment to pioneering innovative
						solutions in the digital finance space.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						In conclusion, Bitget’s partnership with Cecilieslemming marks a
						critical step in bridging the gap between crypto exchange and
						blockchain gaming, with the potential to reshape both industries.
						The collaboration promises to create exciting new experiences for
						users, demonstrating the incredible possibilities of decentralized
						technologies in the world of gaming.
					</p>
				</div>
			</div>
		</>
	);
};

export default SponsorshipBitget;
