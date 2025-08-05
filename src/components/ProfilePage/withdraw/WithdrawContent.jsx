import { useState } from 'react';
import WithdrawMethod from './WithdrawMethod';
import WithdrawDetails from './WithdrawDetails';
import { crypto_currency } from '../../../data';

const WithdrawContent = () => {
	const [depositMethod, setDepositMethod] = useState('crypto');
	const [activeCurrency, setActiveCurrency] = useState(crypto_currency[0]);

	return (
		<div className='flex xl:flex-row flex-col items-center xl:items-stretch gap-6 justify-center xl:justify-between w-full'>
			<WithdrawMethod
				setDepositMethod={setDepositMethod}
				depositMethod={depositMethod}
				activeCurrency={activeCurrency}
				setActiveCurrency={setActiveCurrency}
			/>
			<WithdrawDetails
				activeCurrency={activeCurrency}
				depositMethod={depositMethod}
			/>
		</div>
	);
};

export default WithdrawContent;
