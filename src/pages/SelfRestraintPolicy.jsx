import { useRef } from 'react';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { NavLink } from 'react-router-dom';

const SelfRestraintPolicy = () => {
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
				<h1>Self Restraint Policy</h1>
			</div>
			<ScrollToTopButton scrollRef={contentRef} />

			<ol start='1'>
				<li>
					<strong>Introduction</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						This Self-Restraint Policy outlines the procedures and guidelines
						set forth by Website (hereinafter referred to as the{' '}
						<strong>"Platform"</strong>, <strong>"Website"</strong> or{' '}
						<strong>"We"</strong>) to promote responsible gaming and support
						players who wish to self-restraint from our platform and addictive
						gaming.
					</p>
				</li>
				<li>
					<p>
						If you think you have started spending more money than you can
						afford, or if the game is starting to interfere with your daily
						routine, Website strongly recommends you consider a few measures
						that may help, i.e. to set personal time or deposit limits, or
						activate either Cooling-Off or Self-Exclusion feature.
					</p>
				</li>
			</ul>
			<ol start='2'>
				<li>
					<strong>Self-Assessment</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						Website stands on responsible gaming principles. We have adopted
						number of measures that will allow our players play games in a
						responsible manner. The basis of prevention and control gaming
						addiction is fair self-assessment.
					</p>
				</li>
				<li>
					<p>
						Below we present several statements that will help to determine if
						you have problems with gaming. If you find that 3-4 of these
						statements are true for your online gaming activity or for your
						friend's game, we recommend to seek out professional help from
						specialists:
					</p>
					<ul>
						<li>
							<p>Thoughts about the game take most of Your time;</p>
						</li>
						<li>
							<p>
								To achieve the desired level of joy You need to play with larger
								amounts;
							</p>
						</li>
						<li>
							<p>
								You have difficulty with emotions control. You react keenly to
								normal daily routines;
							</p>
						</li>
						<li>
							<p>In case of loss, You get hysterical and become aggressive;</p>
						</li>
						<li>
							<p>
								You have repeatedly made unsuccessful attempts to control,
								reduce or stop the gaming;
							</p>
						</li>
						<li>
							<p>
								Termination or reduction of playing time makes You annoyed or
								anxious;
							</p>
						</li>
						<li>
							<p>
								Playing in online games is a way for You to avoid problems or
								get rid of a depressed mood;
							</p>
						</li>
						<li>
							<p>
								After an unsuccessful gaming session, You play again to return
								the lost amount of money;
							</p>
						</li>
						<li>
							<p>
								You lie to family members or other people to hide the true
								nature of Your gambling activities;
							</p>
						</li>
						<li>
							<p>
								You have committed illegal actions in order to play in online
								games;
							</p>
						</li>
						<li>
							<p>
								You have lost contact with the family members, or You have
								jeopardized important relationships, career, education, because
								of gaming;
							</p>
						</li>
						<li>
							<p>
								You expect or are confident that the others will help You to
								solve the financial problems caused by gaming.
							</p>
						</li>
					</ul>
				</li>
			</ul>
			<ol start='3'>
				<li>
					<strong>Self-Control</strong>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						The main thing is always balanced decisions about how much money you
						can spend. You are not threatened by gambling addiction, if your
						actions are under control. You need to take the issue of preventing
						ludomania seriously, having decided on a clear sequence of actions:
					</p>
					<ul>
						<li>
							<p>
								<strong>Play for a limited amount of time:</strong>&nbsp;Define
								for yourself the time You spend on games. If you have problems
								with this, set a timer or alarm for a specific time when you
								want to end up a gaming session before starting the game.
							</p>
						</li>
						<li>
							<p>
								<strong>Manage the budget properly:</strong>&nbsp;Determine the
								maximum amount of the deposit and do not exceed it. Never borrow
								money to gamble.
							</p>
						</li>
						<li>
							<p>
								<strong>Find a new hobby:</strong>&nbsp;Find a new hobby and
								combine it with the game.
							</p>
						</li>
						<li>
							<p>
								<strong>Good mood = good game:</strong>&nbsp;Never play if you
								are depressed or stressed.
							</p>
						</li>
						<li>
							<p>
								<strong>Sober Play:</strong>&nbsp;We strongly recommend You
								don't drink alcohol before/during playing Website's games.
							</p>
						</li>
					</ul>
				</li>
			</ul>
			<ol start='4'>
				<li>
					<p>
						If You think that You start spending more money than you can afford,
						or in case gaming starts interfering with your normal daily
						routines, we strongly advise to contact us via email&nbsp;
						<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a> for
						activation measures that can help, such as setting Personal Limits
						on your gaming activities, opting one of Self-Restraint feature and
						get contacts of trusted independent bodies.
					</p>
				</li>
				<li>
					<p>
						<strong>Personal Limits</strong>
					</p>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						To assist You in gambling responsibly we offer the Personal Limits.
						You can contact us via email&nbsp;
						<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a> to
						set limits feature:
					</p>
					<ul>
						<li>
							<p>
								<strong>Deposit Limit:</strong>&nbsp;A limit on your deposits
								for a day, a week, or a month.
							</p>
						</li>
						<li>
							<p>
								<strong>Loss Limit:</strong>&nbsp;A limit on your losses on the
								Platform for a day, a week, or a month. Please note the loss is
								based on the initial deposit and not winnings attributed to the
								deposited amount. If for example you deposit €50, put a Loss
								Limit of €10 and then go on to win €1,000, you can still lose
								more than €10 of the €1,000 balance as it is based on the
								initial deposit instead of the winnings.
							</p>
						</li>
						<li>
							<p>
								<strong>Wager Limit:</strong>&nbsp;A limit on the wagered amount
								for a day, a week, or a month.
							</p>
						</li>
					</ul>
				</li>
			</ul>
			<ol start='6'>
				<li>
					<p>
						<strong>Self-Restraint</strong>
					</p>
					<ul>
						<li>
							<strong>Cooling-Off feature:</strong> you can set the Cooling-Off
							period to&nbsp;
							<strong>24 hours, 7 days, 1 month or 3 months</strong>. While the
							limit is active, you cannot make a deposit at the Platform and you
							will be excluded from all promotional offers, and you can withdraw
							the remaining funds during this period. The Cooling-Off period
							applies to your account immediately. After this period, your
							account is automatically reactivated. You can reduce the
							Cooling-Off period. Your notification of the shortening of the
							Cooling-Off period will take effect during 24 hours from the date
							of receipt of the request by the Platform.
						</li>
					</ul>
					<p>
						If you want to enable the Cooling-Off period, please contact our
						support team by mail&nbsp;
						<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a> and
						inform us regarding chosen period of Cooling-Off. Your request for
						activation Cooling-Off period will not be reported to the gaming
						authority and will not influence on your player's reputation.
					</p>
				</li>
				<li>
					<p>
						<strong>Self-Exclusion feature:</strong>&nbsp;If you need to take a
						break from gaming to prevent or control possible addiction to
						gaming, you can use Our Self-Exclusion function. In the case of
						Self-Exclusion, your account will remain blocked for a specified
						period of time without the possibility of renewal or completely
						closed. The fact of activation Self-Exclusion feature must be
						reported to the gambling authority.
					</p>
				</li>
			</ol>
			<p>
				You should contact our customer support by email&nbsp;
				<a href='mailto:jtinfo@jetton.support'>jtinfo@jetton.support</a> and
				inform us of your decision to stop gaming for a certain period of time:
				<strong>
					6 months, 1 year or 2 years, or any chosen by You period
				</strong>{' '}
				of time. The request will not immediately trigger Self-Exclusion. The
				Platform will first confirm Your identity. After verification You will
				have 24 hours for withdraw funds from Your account. We will take all
				measures to block access to your account and will ensure that you do not
				receive any promotional material. Self-exclusion does not automatically
				end at the end of the exclusion period.
			</p>
			<ol start='8'>
				<li>
					<p>
						<strong>
							How to change the duration of the Self-Exclusion period:
						</strong>
						&nbsp;You can shorten the Self-Exclusion period. Your notification
						of shortening the Self-Exclusion period will only take effect after
						a minimum of 24 hours from the date of receipt of the request by the
						Website. Your request of the extension of the Self-Exclusion period
						will take effect 24 hours after the Website receives it.
					</p>
				</li>
				<li>
					<p>
						<strong>
							What happens after the end of the Self-Exclusion period:
						</strong>
						&nbsp;After the Self-Exclusion period has expired, we will notify
						you by email. Depending on your answer, your account will be:
					</p>
				</li>
			</ol>
			<ul>
				<li>
					<p>
						reactivated as soon as we receive your positive confirmation of
						this,
					</p>
				</li>
				<li>
					<p>completely closed, if You definitely state this</p>
				</li>
				<li>
					<p>
						in the absence of a response, your account will remain deactivated
						and you will continue receive our notifications, inc.
						advertisements.
					</p>
				</li>
			</ul>
			<ol start='10'>
				<li>
					<p>
						<strong>
							What happens to the bets and pending funds in my account:
						</strong>
						&nbsp;We recommend you withdraw funds from your account prior to
						joining / requesting Cooling-off or Self-Exclusion. All our standard
						withdrawal rules apply until functions of Cooling-off or
						Self-Exclusion will be activated, after activation you will be
						restricted in any financial activity in your account.
					</p>
				</li>
				<li>
					<p>
						<strong>Conclusion.</strong>
					</p>
				</li>
			</ol>
			<ul>
				<li>
					By implementing this Self-Restraint Policy, we aim to promote
					responsible gaming behavior, support players in making informed
					choices, and contribute to a healthier gaming experience for our
					players.
				</li>
			</ul>
		</div>
	);
};

export default SelfRestraintPolicy;
