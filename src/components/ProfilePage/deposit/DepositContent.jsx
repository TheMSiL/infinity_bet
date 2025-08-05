import { useState } from 'react';
import DepositMethod from './DepositMethod';
import DepositDetails from './DepositDetails';
import { crypto_currency, exchangers } from '../../../data';

const DepositContent = () => {
	const [depositMethod, setDepositMethod] = useState('crypto');
	const [activeCurrency, setActiveCurrency] = useState(crypto_currency[0]);
	const [activeExchanger, setActiveExchanger] = useState(exchangers[0]);

	const [cardValue, setCardValue] = useState(0);

	return (
		<div className='flex xl:flex-row flex-col items-center xl:items-stretch gap-6 justify-center xl:justify-between w-full'>
			<DepositMethod
				setDepositMethod={setDepositMethod}
				depositMethod={depositMethod}
				activeCurrency={activeCurrency}
				setActiveCurrency={setActiveCurrency}
				cardValue={cardValue}
				setCardValue={setCardValue}
				activeExchanger={activeExchanger}
				setActiveExchanger={setActiveExchanger}
			/>
			<DepositDetails
				cardValue={cardValue}
				activeCurrency={activeCurrency}
				depositMethod={depositMethod}
			/>
		</div>
	);
};

export default DepositContent;
