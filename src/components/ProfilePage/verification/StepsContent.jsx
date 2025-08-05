import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import ver_1 from '../../../assets/verification/verification_1.svg';
import ver_2 from '../../../assets/verification/verification_2.svg';
import ver_3 from '../../../assets/verification/verification_3.svg';
import complete from '../../../assets/verification/verification_complete.png';

const stepTwoInputs = [
	{ name: 'first_name', placeholder: 'Your first name' },
	{ name: 'last_name', placeholder: 'Your last name' },
	{ name: 'country', placeholder: 'Your country' },
	{ name: 'birth_date', placeholder: 'Your birth date' },
];

const StepsContent = ({ step, steps, setStep }) => {

	const [birthDate, setBirthDate] = useState('');

	const currentStep = steps.find(item => item.num === step);

	const formatDate = value => {
		const cleaned = value.replace(/\D/g, '');
		if (cleaned.length <= 2) return cleaned;
		if (cleaned.length <= 4)
			return `${cleaned.slice(0, 2)}${
				cleaned.slice(2, 4) ? '/' + cleaned.slice(2, 4) : ''
			}`;
		return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(
			4,
			8
		)}`;
	};

	const validationSchema = Yup.object({
		first_name: Yup.string().required('Required'),
		last_name: Yup.string().required('Required'),
		country: Yup.string().required('Required'),
		birth_date: Yup.string()
			.matches(/^\d{2}\/\d{2}\/\d{4}$/, 'Invalid date format') 
			.required('Required'),
	});

	useEffect(() => {
		if (step === 3) {
			setTimeout(() => {
				setStep(4);
			}, 3000);
		}
	}, [step]);

	return (
		<div className='xl:p-[30px] p-5 rounded-2xl w-full bg-[#27313D] overflow-hidden'>
			<div className='flex items-center justify-between h-7 font-semibold mb-[30px]'>
				{currentStep.title && (
					<h4 className='2xl:text-xl text-lg'>{currentStep.title}</h4>
				)}
				<p className='text-[#97ACC5] ml-auto'>Step {step}/5</p>
			</div>
			<div className='rounded-2xl bg-[#212A35]  p-5 xl:p-[30px] flex flex-col items-center justify-start'>
				{step === 1 && (
					<>
						<img className='mb-6' src={ver_1} />
						<h5 className='2xl:text-xl text-lg font-semibold mb-3'>
							Verify your identity
						</h5>
						<p className='2xl:max-w-[80%] xl:text-base text-sm text-center text-[#97ACC5] font-medium mb-4'>
							To comply with regulations, we need to verify your identity. Doing
							so helps secure your account and allows you to access our
							services.
						</p>
						<button
							onClick={() => setStep(2)}
							className='red_button w-[250px] h-[46px] flex items-center justify-center font-semibold'
						>
							Verify now
						</button>
					</>
				)}
				{step === 2 && (
					<>
						<img className='mb-6' src={ver_2} alt='Step 2' />
						<h5 className='2xl:text-xl text-lg font-semibold mb-5'>
							Enter your data
						</h5>
						<Formik
							initialValues={{
								first_name: '',
								last_name: '',
								country: '',
								birth_date: '',
							}}
							validationSchema={validationSchema}
							onSubmit={values => setStep(3)}
						>
							{({ setFieldValue, values }) => (
								<Form className='xl:grid flex flex-col xl:grid-cols-2 gap-4 w-full'>
									{stepTwoInputs.map(({ name, placeholder }) => (
										<div key={name}>
											<Field
												name={name}
												type='text'
												value={name === 'birth_date' ? birthDate : values[name]}
												onChange={
													name === 'birth_date'
														? e => {
																const formatted = formatDate(e.target.value);
																setBirthDate(formatted);
																setFieldValue(name, formatted);
														  }
														: e => setFieldValue(name, e.target.value)
												}
												className='w-full placeholder:text-[#9CAEC3] h-[46px] p-[15px] bg-[#232C37] border border-[#364250] rounded-xl focus:border-[#ff614c]'
												placeholder={placeholder}
											/>
											<ErrorMessage
												name={name}
												component='div'
												className='text-red-500 text-sm mt-1'
											/>
										</div>
									))}

									<button
										type='submit'
										className='red_button xl:col-span-2 step_2-btn ml-auto h-[46px] flex items-center justify-center font-semibold'
									>
										Next
									</button>
								</Form>
							)}
						</Formik>
					</>
				)}
				{step === 3 && (
					<>
						<img className='mb-6' src={ver_3} />
						<h5 className='2xl:text-xl text-lg font-semibold mb-3'>
							Processing
						</h5>
						<p className='2xl:max-w-[80%] xl:text-base text-sm text-center text-[#97ACC5] font-medium mb-4'>
							We check your details for verification, it will take no more than
							5 minutes. You can follow the verification status on this page.
						</p>
					</>
				)}
				{step === 4 && (
					<>
						<img className='mb-6' src={ver_3} />
						<h5 className='2xl:text-xl text-lg font-semibold mb-3'>
							Processing
						</h5>
						<p className='2xl:max-w-[80%] xl:text-base text-sm text-center text-[#97ACC5] font-medium mb-4'>
							To complete the verification, a fee of $15 is required. This is to
							confirm your identity, ensuring security and data protection. The
							fee covers the costs of information verification and helps prevent
							fraud. Paying the fee grants access to all services and features
							available after verification, increasing trust in the platform.
						</p>
						<a
							href='#'
							onClick={() => setStep(5)}
							className='red_button w-[250px] h-[46px] flex items-center justify-center font-semibold'
						>
							Pay
						</a>
					</>
				)}
				{step === 5 && (
					<div className='py-[30px]'>
						<h5 className='2xl:text-3xl text-2xl mb-6 font-semibold'>
							Verification complete
						</h5>
						<img src={complete} />
					</div>
				)}
			</div>
		</div>
	);
};

export default StepsContent;
