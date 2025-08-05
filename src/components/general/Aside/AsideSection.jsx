import { NavLink } from 'react-router-dom';
import useAppContext from '../../../hooks/useAppContext';

const AsideSection = ({ items }) => {
	const { setIsAsideOpen } = useAppContext();

	const handleClick = () => {
		if (window.matchMedia('(max-width: 767px)').matches) {
			setIsAsideOpen(false);
		}
	};

	return (
		<div className='mb-8'>
			<h4 className='text-[#70839A] pl-5 font-bold mb-3'>{items.title}</h4>
			<ul className='flex flex-col'>
				{items.links.map(item => (
					<NavLink
						className='h-[50px] px-5 aside_item font-bold py-3 relative flex items-center gap-4 text-[#98ACC5]'
						to={item.link}
						key={item.text}
						onClick={handleClick}
					>
						<div
							className='aside_item-svg'
							dangerouslySetInnerHTML={{ __html: item.img }}
						/>
						{item.text}
					</NavLink>
				))}
			</ul>
		</div>
	);
};

export default AsideSection;
