import { NavLink } from 'react-router-dom';

const links = [
	{
		href: '/license',
		title: 'License',
	},
	{
		href: '/dispute-resolution-policy',
		title: 'Dispute Resolution Policy',
	},
	{
		href: '/responsible-gaming-policy',
		title: 'Responsible Gaming Policy',
	},
	{
		href: '/privacy_policy',
		title: 'Privacy Notice',
	},
	{
		href: '/terms-and-conditions',
		title: 'Terms and Conditions',
	},
	{
		href: '/self-restraint-policy',
		title: 'Self-Restraint Policy',
	},
];


const FooterLinks = () => {
	return (
		<ul className='sm:py-10 py-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 border-b border-b-[#3b4450]'>
			{links.map(link => {
				return (
					<li
						className='cursor-pointer text-gray-300 hover:text-[#FF614C]'
						key={link.title}
					>
						<NavLink to={link.href}>
							{link.title}
						</NavLink>
					</li>
				);
			})}
		</ul>
	);
};

export default FooterLinks;
