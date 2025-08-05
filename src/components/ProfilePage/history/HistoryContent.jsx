import { useState } from 'react';
import HistoryNav from './HistoryNav';
import HistoryItems from './HistoryItems';

const HistoryContent = () => {
	const [activeHistory, setActiveHistory] = useState('deposits');

	return (
		<div className='bg-[#212A35] rounded-2xl p-5 lg:p-[30px]'>
			<HistoryNav
				activeHistory={activeHistory}
				setActiveHistory={setActiveHistory}
			/>
			<HistoryItems activeHistory={activeHistory}/>
		</div>
	);
};

export default HistoryContent;
