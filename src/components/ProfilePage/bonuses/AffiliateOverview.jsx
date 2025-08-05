import { useState } from 'react';
import overview_img from '../../../assets/bonuses/bonuses_overview.png';
import { copyToClipboard } from '../../../helpers';
import AffiliateNav from './AffiliateNav';

const AffiliateOverview = ({ activeAffiliate, setActiveAffiliate }) => {
	const [copied, setCopied] = useState({});
	return (
		<div className='grid xl:grid-cols-2 gap-8'>
			<div>
				<AffiliateNav
					activeAffiliate={activeAffiliate}
					setActiveAffiliate={setActiveAffiliate}
				/>
				<h4 className='mb-2 2xl:text-xl text-lg font-semibold'>
					About our affiliate program
				</h4>
				<p className='text-[#97ACC5] font-medium 2xl:text-base text-sm mb-6'>
					Affiliate program is a true leader in the crypto casino market,
					offering players unique opportunities to earn money and expand their
					audience.
				</p>
				<div className='rounded-xl text-[#FF614C] text-[15px] border flex items-center 2xl:text-xl lg:text-lg px-4 border-[#364250] mb-4 bg-[#27313D] h-[62px]'>
					1 referral = 5$ balance + 5% deposit
				</div>
				<h6 className='text-medium 2xl:text-lg text-base mb-3'>
					Your personal code
				</h6>
				<div className='flex items-center py-2 px-4 justify-between h-[62px] rounded-xl border border-[#364250] mb-6 bg-[#232C37]'>
					<p className='text-medium 2xl:text-lg text-base text-[#9CAEC3]'>
						AJ34NL9C9
					</p>
					<button
						onClick={() => copyToClipboard('AJ34NL9C9', setCopied)}
						disabled={copied['AJ34NL9C9']}
						className={`rounded-xl flex items-center text-[#25CF30] justify-center flex-shrink-0 bg-[#232931] p-3 ${
							copied['AJ34NL9C9'] ? 'opacity-50' : ''
						}`}
					>
						{!copied['AJ34NL9C9'] ? (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='16'
								height='16'
								viewBox='0 0 16 16'
								fill='none'
							>
								<g clipPath='url(#clip0_549_23828)'>
									<path
										d='M6.48962 13.0001C4.92761 13.0001 3.65625 11.7288 3.65625 10.1667V3.3335H2.48962C1.47827 3.3335 0.65625 4.1554 0.65625 5.16675V14.1667C0.65625 15.1781 1.47827 16.0001 2.48962 16.0001H10.8229C11.8342 16.0001 12.6562 15.1781 12.6562 14.1667V13.0001H6.48962Z'
										fill='#25CF30'
									/>
									<path
										d='M15.3229 1.83337C15.3229 0.820679 14.5022 0 13.4896 0H6.48962C5.47693 0 4.65625 0.820679 4.65625 1.83337V10.1666C4.65625 11.1793 5.47693 12 6.48962 12H13.4896C14.5022 12 15.3229 11.1793 15.3229 10.1666V1.83337Z'
										fill='#25CF30'
									/>
								</g>
								<defs>
									<clipPath id='clip0_549_23828'>
										<rect width='16' height='16' fill='white' />
									</clipPath>
								</defs>
							</svg>
						) : (
							'copied'
						)}
					</button>
				</div>
				<p className='text-[#97ACC5] font-medium 2xl:text-base text-sm'>
					If you have any questions about the affiliate program or if you want
					to switch to individual terms, then write us an email: partners@.com
				</p>
			</div>
			<img className='rounded-2xl sm:block hidden h-full object-cover' src={overview_img} />
		</div>
	);
};

export default AffiliateOverview;
