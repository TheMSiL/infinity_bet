import { useState } from 'react';
import StepsBlock from './StepsBlock';
import StepsContent from './StepsContent';

const steps = [
	{
		num: 1,
		text: 'Start verification',
		title: 'Account activation',
	},
	{
		num: 2,
		text: 'Data input',
		title: 'Enter your data',
	},
	{
		num: 3,
		text: 'Checking',
		title: 'Account checking',
	},
	{
		num: 4,
		text: 'Confirming',
		title: 'Account confirming',
	},
	{
		num: 5,
		text: 'Verification complete',
		title: '',
	},
];

const VerificationContent = () => {
	const [step, setStep] = useState(1);

	return (
		<div className='flex flex-col lg:flex-row items-stretch gap-3 w-full'>
			<StepsBlock step={step} steps={steps} />
			<StepsContent step={step} steps={steps} setStep={setStep} />
		</div>
	);
};

export default VerificationContent;
