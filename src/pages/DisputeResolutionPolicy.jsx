import { useRef } from 'react';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { NavLink } from 'react-router-dom';

const DisputeResolutionPolicy = () => {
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
				<h1>Dispute Resolution Policy</h1>
			</div>
			<ScrollToTopButton scrollRef={contentRef} />

			<p>
				<strong>Introduction</strong>
			</p>
			<ol>
				<li>
					This Dispute Resolution Policy outlines the procedures and mechanisms
					established by Website (hereinafter referred to as the{' '}
					<strong>"Platform"</strong>, <strong>"Website"</strong> or{' '}
					<strong>"We"</strong>), to address and resolve disputes that may arise
					between the Website and its players. We have formulated this policy to
					ensure transparency, fairness, and effective resolution processes.
				</li>
			</ol>
			<p>
				<strong>Communication Channels</strong>
			</p>
			<ol>
				<li>
					Customer Support: We encourage players to first contact our dedicated
					customer support team to address any concerns, questions, or disputes
					they may have. Our customer support team is available via email
					jtinfo@jetton.support.
				</li>
				<li>
					Comprehensive Information: Players are encouraged to provide as much
					relevant information as possible when submitting a dispute, including
					account details, transaction history, and a detailed description of
					the issue. Some complaints may require verification of your identity.
					If such information is required, we will ask you to provide us with
					copies of your documents.
				</li>
			</ol>
			<p>
				<strong>Internal Review and Resolution</strong>
			</p>
			<ol>
				<li>
					Prompt Review: Upon receiving a dispute, our customer support team
					will initiate an internal review of the matter in a timely manner
					(within 48 hours). Be notified some issues may take more time up to 30
					calendar days.
				</li>
				<li>
					Transparent Communication: We will keep the involved parties informed
					of the progress of the investigation and any relevant updates during
					the resolution process.
				</li>
				<li>
					Resolution Proposal: Based on the review, we will propose a resolution
					that aims to be fair and in accordance with our Terms and Conditions.
				</li>
			</ol>
			<p>
				<strong>Escalation Process</strong>
			</p>
			<ol>
				<li>
					Unresolved Disputes: If the player is not satisfied with the
					resolution proposed by our customer support team, they have the option
					to escalate the dispute to a higher authority within our organization.
					Internal Escalation Review: The escalated dispute will be reviewed by
					a higher-level team to ensure that all possible avenues for resolution
					have been explored.
				</li>
			</ol>
			<p>
				<strong>Fairness and Transparency</strong>
			</p>
			<ol>
				<li>
					Documentation: We maintain comprehensive records of all disputes,
					investigations, and resolutions to ensure transparency and
					accountability in our dispute resolution processes.
				</li>
				<li>
					Timely Response: We strive to provide prompt responses to all disputes
					and ensure that players are kept informed throughout the resolution
					process.
				</li>
			</ol>
			<p>
				<strong>Conclusion</strong>
			</p>
			<ol>
				<li>
					At Platform, we are dedicated to maintaining a fair and transparent
					gaming environment for our players.
				</li>
				<li>
					By adhering to this Dispute Resolution Policy, we aim to uphold the
					trust of our players, ensure their satisfaction, and contribute to a
					positive and enjoyable gaming experience for all.
				</li>
			</ol>
		</div>
	);
};

export default DisputeResolutionPolicy;
