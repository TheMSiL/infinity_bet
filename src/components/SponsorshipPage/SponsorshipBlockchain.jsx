import blockchain from '../../assets/blockchain/blockchain.webp';
import blockchain_1 from '../../assets/blockchain/blockchain_1.jpg';
import blockchain_2 from '../../assets/blockchain/blockchain_2.png';

const SponsorshipBlockchain = () => {
	return (
		<>
			<div className='flex lg:flex-row flex-col items-center gap-4 lg:gap-8 mb-6 xl:mb-12'>
				<img className='xl:max-w-full max-w-[250px]' src={blockchain} />
				<div className='flex flex-col gap-4'>
					<h2 className='2xl:text-[48px] leading-normal text-3xl xl:text-4xl font-semibold'>
						Blockchain.com
					</h2>
					<p className='text-xl xl:text-2xl font-medium'>
						Official Crypto Wallet and Exchange Partner
					</p>
					<p className='text-[#758AA3] xl:text-base 480:text-sm text-xs font-medium'>
						In 2023, we proudly expanded our partnership with the Argentina
						Football Association (AFA), bringing the power of blockchain and
						cryptocurrency to the world of football. Blockchain.com, a leader in
						crypto wallets and exchanges, has always been committed to
						empowering individuals and organizations through cutting-edge
						digital finance solutions. With AFA's global fanbase, particularly
						in Argentina and Latin America, this partnership opens up exciting
						new opportunities to introduce blockchain technology and crypto
						assets to millions of sports fans. By combining the excitement of
						football with the innovative potential of blockchain, we are helping
						to shape the future of both industries and offer fans new ways to
						engage with their favorite teams.
					</p>
				</div>
			</div>
			<div className='grid lg:grid-cols-2 gap-8 mb-6 xl:mb-12'>
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>
						A New Era for Decentralized Online Casinos
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						The cryptocurrency exchange Blockchain.com has become one of the
						main sponsors of the decentralized online casino Cecilieslemming for
						the next 5 years. During this period, Blockchain.com will help
						implement new innovations in Cecilieslemming that will have a
						positive impact on the transparency, technology and security of the
						entire gaming process and the experience of using our casino.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						As part of this agreement, Blockchain.com will participate in
						expanding the payment methods, the list of cryptocurrencies
						available for deposit and withdrawal, as well as integrating the
						work of systems on new blockchains. In addition, regular independent
						security audits of intra-system nodes operating on different
						blockchains will also be conducted, which can affect the protection
						against attacks by third parties and other intruders on the
						Cecilieslemming system as a whole.
					</p>
				</div>
				<img className='rounded-2xl' src={blockchain_1} />
			</div>
			<div className='grid lg:grid-cols-2 gap-8 '>
				<img className=' rounded-2xl' src={blockchain_2} />
				<div className='flex flex-col gap-4'>
					<p className='text-xl xl:text-2xl font-medium'>Industry Impact</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						Overall, this sponsorship is poised to have a positive impact on the
						industry. It highlights the growing convergence between blockchain
						technology and online gaming, underscoring the potential for
						innovation in the decentralized finance sector. As other companies
						observe the success of this partnership, it may encourage further
						integration of blockchain solutions in various industries, driving
						broader adoption and technological advancements.
					</p>
					<p className='text-[#758AA3] font-medium xl:text-base 480:text-sm text-xs'>
						In summary, Blockchain.com’s sponsorship of Cecilieslemming is set
						to create a synergistic relationship that benefits both parties
						while advancing the broader industry by demonstrating the practical
						applications of blockchain technology in online gaming.
					</p>
				</div>
			</div>
		</>
	);
};

export default SponsorshipBlockchain;
