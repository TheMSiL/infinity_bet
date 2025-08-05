import { useRef } from 'react';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { NavLink } from 'react-router-dom';

const PrivacyPolicy = () => {
	const contentRef = useRef(null);
	return (
		<div className='policy_page-wrap relative' ref={contentRef}>
			<div className='relative py-8'>
				<NavLink to='/' className='absolute top-4 right-0 cursor-pointer'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='13'
						height='13'
						viewBox='0 0 13 13'
						fill='none'
					>
						<path
							d='M1.1967 1.19673C1.54817 0.845262 2.11802 0.845262 2.46949 1.19673L11.8033 10.5305C12.1548 10.882 12.1548 11.4519 11.8033 11.8033C11.4518 12.1548 10.882 12.1548 10.5305 11.8033L1.1967 2.46953C0.845227 2.11805 0.845227 1.54821 1.1967 1.19673Z'
							fill='#8793A5'
						/>
						<path
							d='M1.1967 11.8033C0.845227 11.4519 0.845228 10.882 1.1967 10.5305L10.5305 1.19673C10.882 0.845262 11.4518 0.845262 11.8033 1.19673C12.1548 1.54821 12.1548 2.11805 11.8033 2.46953L2.46949 11.8033C2.11802 12.1548 1.54817 12.1548 1.1967 11.8033Z'
							fill='#8793A5'
						/>
					</svg>
				</NavLink>
				<h1>Privacy Notice</h1>
			</div>
			<ScrollToTopButton scrollRef={contentRef} />

			<ol start='1'>
				<li>
					<strong>INTRODUCTION</strong>
				</li>
			</ol>

			<ul>
				<li>
					<p>
						This Website (hereinafter -- the <strong>"Website"</strong>,{' '}
						<strong>"We"</strong>, <strong>"Us"</strong> or
						<strong>"Our"</strong>), values its Player's (hereinafter -- the{' '}
						<strong>"Player"</strong> or
						<strong>"You"</strong>) privacy and confidentiality.
					</p>
				</li>
				<li>
					<p>
						This Privacy Notice sets out the ways we collect and use your
						personal data when You engage with Website and use Our services via
						the Website&nbsp;(hereinafter -- the "Platform"). This Notice
						together with Terms and Conditions is available at Our Platform and
						contains information on how We process and collect any Personal Data
						that You provide to Us. By visiting Our Platform, You are accepting
						and consenting with this Notice.&nbsp;
						<strong>
							IF YOU DO NOT AGREE WITH THE TERMS OF THIS PRIVACY NOTICE AND DO
							NOT WISH TO PROVIDE US WITH THE PERSONAL INFORMATION WE REQUIRE,
							PLEASE DO NOT USE THIS PLATFORM.
						</strong>
					</p>
				</li>
				<li>
					<p>
						In this Privacy Notice, You can find an explanation of how You can
						ensure that Your Personal Data is handled in a responsible manner
						and in accordance with applicable data protection legislation.
					</p>
				</li>
				<li>
					<p>
						This Privacy Notice is applicable to EU citizens Personal Data, all
						other Players will be treated due to their local laws.
					</p>
				</li>
			</ul>
			<ol start='2'>
				<li>
					<strong>CONTACT DETAILS</strong>
				</li>
			</ol>
			<ul>
				<li>
					We have appointed a Data Protection Officer (hereinafter --{' '}
					<strong>"DPO"</strong>). If You have any questions regarding the
					processing of Your Personal Data, including any requests for the
					application of Your legal rights, You can contact Our DPO:&nbsp;
					<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a>. The
					time limit for responding to any request is 30 (thirty) calendar days.
					Occasionally it may take us longer than a month if your request is
					particularly complex or you have made a number of requests. In this
					case, we will notify you and keep you updated.
				</li>
			</ul>
			<ol start='3'>
				<li>
					<strong>TYPE OF PERSONAL DATA WE COLLECT</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						We collect and process the following personal information grouped
						into the following categories:
					</p>
					<ul>
						<li>
							<p>
								Identity Data includes first name, maiden name, last name,
								username or similar identifier, title, date of birth, and
								customer ID.
							</p>
						</li>
						<li>
							<p>
								Contact Data includes residential and billing address, email
								address and telephone number(s), Your username in Telegram.
							</p>
						</li>
						<li>
							<p>
								Financial Data includes details of Your sources used to deposit
								money with Us, as well as crypto currency wallet, payment card
								or payment account details, including information contained
								within any bank statements.
							</p>
						</li>
						<li>
							<p>
								Transaction Data includes details about any deposits and
								withdrawals, wagering and other details of games You have played
								on Our Platform.
							</p>
						</li>
						<li>
							<p>
								Technical Data includes internet protocol (IP) address, Your
								login data, browser type and version, time zone setting and
								location, language use, browser plug-in types and versions,
								operating system and platform and other technology on the
								devices You use to access the Platform.
							</p>
						</li>
						<li>
							<p>
								Usage Data includes information about how You use Our Platform
								and the products and services offered on the Platform, Your
								username and password (encrypted), information on the games
								played, login and logout times, duration of Your game play,
								information on claimed bonuses and promotions and Your
								responsible gaming and AML classification.
							</p>
						</li>
						<li>
							<p>
								Marketing and Communications Data includes Your preferences in
								receiving marketing material from Us and Our third parties and
								Your communication preferences.
							</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						We may also collect additional information about You when You
						provide such information to Us through Your use of Our services.
					</p>
				</li>
				<li>
					<p>We do not collect Sensitive Personal Data.</p>
				</li>
			</ul>
			<ol start='4'>
				<li>
					<strong>COLLECTION OF YOUR PERSONAL DATA</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						We use different methоds to collect Personal Data from and about
						You:
					</p>
					<ul>
						<li>
							<p>
								Direct interaction: You provide Us Your Personal Data when
								contacting directly (for example, when you provide information
								to register on the Platform, contact customer support through
								Your user profile, or sign up for a newsletter).
							</p>
						</li>
						<li>
							<p>
								Through third parties or publicly available sources: We may
								obtain Personal Data about you through publicly available
								records or third parties (for example, through the Platform's
								technology). Such third parties include Our Affiliates, public
								authorities, public websites and social media, suppliers and
								vendors.
							</p>
						</li>
					</ul>
				</li>
			</ul>
			<ol start='5'>
				<li>
					<strong>
						PURPOSES AND BASIS OF PROCESSING OF YOUR PERSONAL DATA
					</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						To fulfill Your contract with Us, that is the Terms and Conditions,
						in order to:
					</p>
					<ul>
						<li>
							<p>
								Administer and manage Our customer relationships that is
								providing Our services to You. This includes helping You to
								create and manage Your account and access Our services.
							</p>
						</li>
						<li>
							<p>
								Perform operations related to Your participation in the game
								play or use of Our services, e.g. providing Our customer service
								function (including assisting and tracking issues about customer
								service).
							</p>
						</li>
						<li>
							<p>
								Carry out security reviews to verify Your account for suspected
								breaches of Our Terms and Conditions and/or of applicable law
								and regulations.
							</p>
						</li>
						<li>
							<p>
								Process and verify Your bets and other online transactions,
								including payment transactions.
							</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						To fulfill Our legal and regulatory obligations (such as licensing
						requirements and Anti Money Laundering Regulations):
					</p>
					<ul>
						<li>
							<p>
								Monitor game play and transactions to investigate fraud,
								terrorism and money laundering.
							</p>
						</li>
						<li>
							<p>
								Provide a variety of tools in order to control and monitor Your
								gaming habits and manage problem gambling.
							</p>
						</li>
						<li>
							<p>Carry out required due-diligence procedures.</p>
						</li>
						<li>
							<p>Conduct age and identity verification procedures.</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						For business and operational purposes on the basis of Our legitimate
						interest. When We, for instance, perform statistical analysis, the
						processing is based on a balance of interest, which means that We
						have a legitimate interest in the processing of data (that is a
						commercial interest in developing Our services). We are processing
						Your Personal Data on the basis of Our legitimate interest in order
						to:
					</p>
					<ul>
						<li>
							<p>Contact You about Our services.</p>
						</li>
						<li>
							<p>
								Provide You with tailored services, assistance and feedback if
								You have questions regarding Your use of Our services.
							</p>
						</li>
						<li>
							<p>
								Perform statistical analysis to improve and develop Our current
								games and services and develop new and exciting features. In
								carrying out such an analysis, We will mainly use the data in an
								aggregated form.
							</p>
						</li>
						<li>
							<p>
								Investigate complaints and monitor accounts to prevent the use
								of unfair practices.
							</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						In accordance with Your preferences and on the basis of Your
						consent:
					</p>
					<ul>
						<li>
							<p>
								Customize marketing material and Your Platform experience, e.g.
								by recommending appropriate games/services and presenting You
								with targeted bonus offers and similar. Such customization is
								based on the history of the game and promotions and services in
								which You participated.
							</p>
						</li>
						<li>
							<p>
								Sending marketing material, e.g. information on new services and
								promotions, which, in Our opinion, may be of interest on the
								basis of promotions and services in which You participated.
							</p>
						</li>
						<li>
							<p>
								If We have performed any data processing that will require Your
								consent, We have obtained such consent from You in connection
								with the specific processing activity.
							</p>
						</li>
					</ul>
				</li>
			</ul>
			<ol start='6'>
				<li>
					<strong>SHARING YOUR PERSONAL DATA</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>We share personal data with:</p>
					<ul>
						<li>
							<p>Analytics companies</p>
						</li>
						<li>
							<p>Advertising agencies</p>
						</li>
						<li>
							<p>Social Media companies</p>
						</li>
						<li>
							<p>Risk and fraud agencies</p>
						</li>
						<li>
							<p>Customer service agencies</p>
						</li>
						<li>
							<p>Regulators</p>
						</li>
						<li>
							<p>Credit Reference Agencies</p>
						</li>
						<li>
							<p>Game providers</p>
						</li>
						<li>
							<p>Payment providers</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						We disclose anonymized data (such as aggregated statistics) about
						the players in order to describe our sales, customers, traffic
						patterns and other information to prospective partners, advertisers,
						investors and other reputable third parties and for other lawful
						purposes, but these statistics will not contain your personal data.
					</p>
				</li>
				<li>
					<p>
						Occasionally we are required by law, court order or governmental
						authority to disclose certain types of personal data.
					</p>
				</li>
				<li>
					<p>
						We may share your personal data with organizations who provide us
						with verification services. For further information You can contact
						our DPO&nbsp;
						<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a>.
					</p>
				</li>
			</ul>
			<ol start='7'>
				<li>
					<strong>OVERSEAS TRANSFER OF YOUR INFORMATION</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						We transfer personal data to organizations outside the European
						Economic Area ("EEA") in connection with the provision of services
						and for the purposes listed above.
					</p>
				</li>
				<li>
					<p>
						Where data is transferred outside the EEA we will do so under
						standard contractual clauses or binding corporate rules or any other
						acceptable method that ensures a protection of your data to the
						standard required within the EEA.
					</p>
				</li>
				<li>
					<p>
						If your personal data is transferred by us outside the EEA in
						accordance with paragraph above, we will take all reasonable steps
						to ensure that adequate measures are in place to keep your personal
						data as secure as it is within the EEA and in accordance with this
						Privacy Policy.
					</p>
				</li>
			</ul>
			<ol start='8'>
				<li>
					<strong>RETAINING YOUR PERSONAL DATA</strong>
				</li>
			</ol>
			<ul>
				<li>
					We retain the Personal Data only as long is it necessary to fulfill
					the purposes for which the data was collected. Due to regulatory
					requirements (such as licensing requirements), most of Your data is
					stored as long as You are registered with Website. In case You want to
					close or delete Your account, all data (such as which segment You
					belong to or any other information generated for marketing purposes)
					is erased, unless it is required by legislation or regulatory
					requirements (such as licensing requirements) that We retain the data.
					In that case, such data will be kept as long as required in accordance
					with the requirements of the applicable laws and/or regulations (e.g.
					minimum of 5 years after the deleting Player's game account).
				</li>
			</ul>
			<ol start='9'>
				<li>
					<strong>
						YOUR RIGHTS UNDER APPLICABLE DATA PROTECTION LEGISLATION
					</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>You have the rights to:</p>
					<ul>
						<li>
							<p>Information about how we use your personal data.</p>
						</li>
						<li>
							<p>Access the personal data we hold about you.</p>
						</li>
						<li>
							<p>Request we erase your personal data.</p>
						</li>
						<li>
							<p>
								Object to us processing your personal data where legal basis is
								our legitimate interests. Including for marketing processes.
							</p>
						</li>
						<li>
							<p>Rectify any inaccurate personal data we process.</p>
						</li>
						<li>
							<p>Request we restrict our processing of your data.</p>
						</li>
						<li>
							<p>
								Request we share your information with another organization
								(data portability).
							</p>
						</li>
						<li>
							<p>
								Request an explanation of the logic involved where we make
								decisions about you solely through automated means.
							</p>
						</li>
						<li>
							<p>Lodge a complaint with a data protection regulator.</p>
						</li>
						<li>
							<p>
								Withdraw your consent where we have specifically requested your
								consent to process your personal data and have no other lawful
								conditions by contacting&nbsp;
								<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a>
								. You can withdraw your consent for receiving direct marketing
								by within your account settings on our Platform or mobile
								application.
							</p>
						</li>
					</ul>
				</li>
				<li>
					<p>
						If you would like to exercise any of your rights then you can do so
						by contacting us via email us at&nbsp;
						<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a>.
					</p>
				</li>
				<li>
					<p>
						Where you make a request in respect of your rights we will require
						proof of identification. We may also ask that you clarify your
						request. If a third-party is making a request on your behalf we will
						ask them for your authorization that they act on your behalf and
						additional photographic identity verification.
					</p>
				</li>
			</ul>
			<ol start='10'>
				<li>
					<strong>WITHDRAWING YOUR CONSENT</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						Where We process Your Personal Data based on Your consent, depending
						on your country of residence, You have the right to withdraw Your
						consent for processing of Your Personal Data or to change channels
						for receiving information at any time by changing the settings in
						Your account.
					</p>
				</li>
				<li>
					<p>
						If You want to unsubscribe from receiving marketing materials -- in
						each e-mail there is also a way for You to unsubscribe or "opt-out"
						in any marketing We send you.
					</p>
				</li>
				<li>
					<p>
						You should be aware that even if You do not consent to receive
						marketing messages, You may still receive the occasional service
						email from Website which shall inform You of any changes to Terms
						and Conditions and this Privacy Notice, as well as anything else
						that may impact the service We provide to You.
					</p>
				</li>
			</ul>
			<ol start='11'>
				<li>
					<strong>AUTOMATED DECISION MAKING AND PROFILING</strong>
				</li>
			</ol>
			<ul>
				<li>
					We are legally obligated to take measures to meet the requirements
					under the rules around Anti Money Laundering, anti-terrorist
					financing, fraud and responsible gaming. In order to do this We may
					rely on programs that monitor player behavior. We may also use
					segmentation in order to divide Our Players into groups based on the
					behavior, e.g. in the area of marketing.
				</li>
			</ul>
			<ol start='12'>
				<li>
					<strong>DATA SECURITY MEASURES</strong>
				</li>
			</ol>
			<ul>
				<li>
					We understand the importance of data security measures and techniques
					and strive to ensure that Your data is safe with Us. We have put in
					place several measures to protect Your data from unauthorized access
					to and alteration as well disclosure and destruction of information.
				</li>
			</ul>
			<ol start='13'>
				<li>
					<strong>TRANSLATIONS OF THIS PRIVACY NOTICE</strong>
				</li>
			</ol>
			<ul>
				<li>
					We have translated this Privacy Notice from English into other
					languages. We have done this to ensure that Our Players are clear
					about how We treat their Personal Data. In case of any discrepancy
					between the meanings of any translated versions of this Privacy
					Notice, the meaning of this English language version shall prevail.
				</li>
			</ul>
			<ol start='14'>
				<li>
					<strong>AMENDMENTS TO THIS PRIVACY NOTICE</strong>
				</li>
			</ol>
			<ul>
				<li>
					This Notice may be adjusted from time to time. You will always find
					the latest version of this Notice on Our Platform. If We make any
					significant changes to this Notice, We will notify You of these
					changes, either by email and/or by adding information about the
					changes on Our Platform, before any the changes take effect.
				</li>
			</ul>
		</div>
	);
};

export default PrivacyPolicy;
