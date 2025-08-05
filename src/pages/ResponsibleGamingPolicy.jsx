import { useRef } from 'react';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { NavLink } from 'react-router-dom';

const ResponsibleGamingPolicy = () => {
	const contentRef = useRef(null);
	return (
		<div
			className='policy_page-wrap relative responsible_gaming'
			ref={contentRef}
		>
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
				<h1>Responsible Gaming Policy</h1>
			</div>
			<ScrollToTopButton scrollRef={contentRef} />

			<p>
				<strong>Our Commitment</strong>
			</p>
			<p>
				Our Website (hereinafter referred to as <strong>"Website"</strong>,{' '}
				<strong>"We"</strong>, <strong>"Us"</strong>, or
				<strong>"Our"</strong>) is dedicated to providing an enjoyable gaming
				experience while recognizing our responsibility in preventing
				problematic behavior. Please consider the following advice and avoid
				gambling irresponsibly:
			</p>

			<p>
				<strong>Gambling Responsibly</strong>
			</p>
			<ul>
				<li>
					Gambling should be a form of entertainment, not a means to make money.
				</li>
				<li>Always gamble in moderation.</li>
				<li>Avoid chasing losses.</li>
				<li>Keep track of the time and money you spend while gambling.</li>
				<li>Establish time and money limits.</li>
				<li>
					Ensure gambling does not affect your day-to-day responsibilities.
				</li>
				<li>Only gamble if you can afford to cover any potential losses.</li>
				<li>Take a break by excluding yourself if you feel the need.</li>
			</ul>

			<p>
				<strong>Do You Think Gambling Is a Problem?</strong>
			</p>
			<p>
				Ask yourself the following questions if you are concerned about gambling
				negatively affecting your life or that of someone you know:
			</p>
			<ul>
				<li>Does gambling affect your work?</li>
				<li>Have you had disputes with family or friends about gambling?</li>
				<li>Do you feel guilty or remorseful after losing money?</li>
				<li>Do you have the urge to win back your losses?</li>
				<li>Have you borrowed money to finance gambling?</li>
				<li>Do you see gambling as a source of income?</li>
				<li>Have you sold personal items to finance gambling?</li>
				<li>Have you gambled longer than planned?</li>
				<li>Have you played until you ran out of money?</li>
				<li>Do you prioritize gambling over other responsibilities?</li>
			</ul>
			<p>
				If you answered <strong>'YES'</strong> to most of these questions,
				gambling may be causing difficulties. Please seek support from the
				professional organizations listed below.
			</p>

			<p>
				<strong>Gamblers Counseling Organizations</strong>
			</p>
			<ul>
				<li>
					<strong>Gamblers Anonymous</strong>
				</li>
				<li>
					<strong>Gambling Therapy</strong>
				</li>
				<li>
					<strong>GamCare</strong>
				</li>
			</ul>

			<p>
				<strong>How We Can Help</strong>
			</p>
			<p>
				If you are concerned about your gambling behavior, we recommend taking a
				break by excluding yourself from your account. Self-exclusion will lock
				your account for at least 6 months, and no promotional materials will be
				sent.
			</p>
			<p>
				Contact our Customer Support team via email at{' '}
				<strong>jtinfo@jetton.support</strong> for assistance. We also offer a
				7-day cooling-off period. Additionally, we advise reaching out to all
				other gambling platforms where you have accounts and requesting
				self-exclusion there.
			</p>

			<p>
				<strong>Underage Gambling</strong>
			</p>
			<p>
				Players must be of legal gambling age (at least 18+) to use the Website.
				It is the player’s responsibility to ensure compliance with the legal
				age requirements in their jurisdiction. Parents should take the
				following precautions:
			</p>
			<ul>
				<li>Protect devices with passwords.</li>
				<li>Do not leave devices unattended while logged in.</li>
				<li>
					Ensure account details and credit cards are inaccessible to children.
				</li>
				<li>Do not save passwords on devices; keep them stored securely.</li>
			</ul>

			<p>
				<strong>Conclusion</strong>
			</p>
			<p>
				Our Responsible Gaming Policy reflects our commitment to promoting safe
				and enjoyable gaming experiences. We encourage all players to gamble
				responsibly and seek support when necessary.
			</p>
		</div>
	);
};

export default ResponsibleGamingPolicy;
