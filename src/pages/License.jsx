import { useRef } from 'react';
import ScrollToTopButton from '../components/general/ScrollToTopButton';
import { NavLink } from 'react-router-dom';

const License = () => {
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
				<h1>License Policy</h1>
			</div>
			<ScrollToTopButton scrollRef={contentRef} />

			<p>
				<strong>Introduction</strong>
			</p>
			<ol>
				<li>
					This License Policy outlines the terms and conditions under which the
					Platform (hereinafter referred to as
					<strong> "Platform"</strong>, <strong>"Website"</strong>, or{' '}
					<strong>"We"</strong>) operates under its licensing arrangements to
					ensure compliance with all relevant laws and regulations.
				</li>
			</ol>
			<p>
				<strong>Licensing Details</strong>
			</p>
			<ol>
				<li>
					Authorized Entity: The Platform operates under a license issued by a
					recognized regulatory authority, ensuring legal compliance and
					adherence to industry standards.
				</li>
				<li>
					Jurisdiction: Our license permits us to provide services to players
					within specified jurisdictions where our operations are legally
					allowed.
				</li>
			</ol>
			<p>
				<strong>Compliance and Transparency</strong>
			</p>
			<ol>
				<li>
					Regular Audits: We undergo regular compliance checks and audits by the
					licensing authority to ensure fair practices and maintain the
					integrity of our operations.
				</li>
				<li>
					Public Record: Our license details are publicly available for
					verification on the regulatory authority’s official website.
				</li>
			</ol>
			<p>
				<strong>Player Responsibilities</strong>
			</p>
			<ol>
				<li>
					Legal Age: Players must be of legal age to use our services, as
					defined by the jurisdiction in which they reside.
				</li>
				<li>
					Jurisdictional Restrictions: Players are responsible for ensuring that
					their participation is not in violation of any laws applicable in
					their jurisdiction.
				</li>
			</ol>
			<p>
				<strong>Fair Play and Security</strong>
			</p>
			<ol>
				<li>
					Ethical Practices: We are committed to providing a fair gaming
					environment through the use of licensed software and secure random
					number generators.
				</li>
				<li>
					Data Protection: We adhere to strict data protection policies to
					ensure the safety and confidentiality of our players’ information.
				</li>
			</ol>
			<p>
				<strong>Conclusion</strong>
			</p>
			<ol>
				<li>
					Our License Policy demonstrates our commitment to transparency,
					compliance, and maintaining a trustworthy platform for all players.
				</li>
				<li>
					We encourage players to review our licensing details and reach out to
					our support team for any inquiries or clarifications.
				</li>
			</ol>
		</div>
	);
};

export default License;
