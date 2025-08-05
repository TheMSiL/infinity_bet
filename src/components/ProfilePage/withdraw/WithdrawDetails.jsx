import React, { useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

const WithdrawDetails = ({
	depositMethod,
	activeCurrency,
	maxAmount = 10000,
}) => {
	const cryptoFormFields = [
		{
			section: 'Withdraw details',
			fields: [
				{
					name: 'wallet_address',
					label: 'Wallet Address',
					placeholder: 'Enter wallet address',
					validation: {
						required: true,
						min: 26,
						max: 35,
					},
				},
				{
					name: 'comment',
					label: 'Comment (optional)',
					placeholder: 'Enter comment',
					required: false,
				},
				{
					name: 'amount',
					label: 'Withdrawal amount in dollar',
					placeholder: '0.0',
					hasMax: true,
					validation: {
						min: 100,
						max: maxAmount,
						required: true,
					},
				},
			],
		},
	];

	const bankFormFields = [
		{
			section: 'Enter details',
			fields: [
				{
					name: 'bank_name',
					label: 'Bank name',
					placeholder: 'Enter bank name',
					validation: {
						min: 2,
						max: 100,
						required: true,
					},
				},
				{
					name: 'receiver_name',
					label: 'Receivers name',
					placeholder: 'Enter receivers name',
					validation: {
						min: 2,
						max: 100,
						required: true,
					},
				},
			],
		},
		{
			section: 'Withdraw details',
			fields: [
				{
					name: 'card_number',
					label: 'Bank name',
					placeholder: 'Enter card number',
					validation: {
						pattern: /^(\d{4}\s?){4}$/,
						required: true,
					},
				},
				{
					name: 'comment',
					label: 'Comment (optional)',
					placeholder: 'Enter comment',
					required: false,
				},
				{
					name: 'amount',
					label: 'Withdrawal amount in dollar',
					placeholder: '0.0',
					hasMax: true,
					validation: {
						min: 100,
						max: maxAmount,
						required: true,
					},
				},
			],
		},
	];

	const cryptoValidationSchema = Yup.object({
		wallet_address: Yup.string()
			.required('Please enter wallet address')
			.min(26, 'Wallet address must be at least 26 characters')
			.max(35, 'Wallet address cannot exceed 35 characters')
			.matches(
				/^[A-Za-z0-9]+$/,
				'Wallet address can only contain letters and numbers'
			),
		amount: Yup.number()
			.required('Please enter withdrawal amount')
			.min(100, 'Minimum withdrawal amount is $100.00')
			.max(
				maxAmount,
				`Maximum withdrawal amount is $${maxAmount.toLocaleString()}`
			)
			.typeError('Amount must be a valid number'),
		comment: Yup.string().max(500, 'Comment cannot exceed 500 characters'),
	});

	const bankValidationSchema = Yup.object({
		bank_name: Yup.string()
			.required('Please enter bank name')
			.min(2, 'Bank name must be at least 2 characters')
			.max(100, 'Bank name cannot exceed 100 characters'),
		receiver_name: Yup.string()
			.required('Please enter receiver name')
			.min(2, 'Receiver name must be at least 2 characters')
			.max(100, 'Receiver name cannot exceed 100 characters'),
		card_number: Yup.string()
			.required('Please enter card number')
			.matches(
				/^(\d{4}\s?){4}$/,
				'Card number must be 16 digits (format: XXXX XXXX XXXX XXXX)'
			),
		amount: Yup.number()
			.required('Please enter withdrawal amount')
			.min(100, 'Minimum withdrawal amount is $100.00')
			.max(
				maxAmount,
				`Maximum withdrawal amount is $${maxAmount.toLocaleString()}`
			)
			.typeError('Amount must be a valid number'),
		comment: Yup.string().max(500, 'Comment cannot exceed 500 characters'),
	});

	const cryptoInitialValues = {
		wallet_address: '',
		comment: '',
		amount: '',
	};

	const bankInitialValues = {
		bank_name: '',
		receiver_name: '',
		card_number: '',
		comment: '',
		amount: '',
	};

	const handleSubmit = (values, actions) => {
		setTimeout(() => {
			console.log('Submitted values:', values);
			console.log('Method:', depositMethod);
			actions.setSubmitting(false);
			actions.resetForm(); 
		}, 1000);
	};

	const renderField = (
		{ name, label, placeholder, hasMax },
		{ errors, touched, setFieldValue, values }
	) => (
		<div className='flex flex-col gap-3 relative mb-5' key={name}>
			<label htmlFor={name} className='font-semibold 2xl:text-lg text-base'>
				{label}
			</label>
			<div className='relative w-full'>
				<Field
					className={`w-full p-[15px] placeholder:text-[#9CAEC3] font-medium rounded-xl border 
            ${
							errors[name] && touched[name]
								? 'border-red-500 focus:border-red-500'
								: 'border-[#364250] focus:border-[#FF614C]'
						} bg-[#232c37]`}
					type={name === 'amount' ? 'number' : 'text'}
					name={name}
					placeholder={placeholder}
					onKeyUp={e => {
						if (name === 'card_number') {
							const value = e.target.value
								.replace(/\s+/g, '')
								.replace(/[^0-9]/gi, '');
							const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
							setFieldValue(name, formatted);
						}
					}}
				/>
				{hasMax && (
					<button
						type='button'
						onClick={() => setFieldValue('amount', maxAmount)}
						className='absolute cursor-pointer text-[#FF614C] hover:text-[#FF614C]/80 bottom-[15px] right-[15px] font-semibold'
					>
						MAX
					</button>
				)}
			</div>
			{errors[name] && touched[name] && (
				<div className='text-red-500 text-sm mt-1 flex items-center'>
					<svg className='w-4 h-4 mr-1' fill='currentColor' viewBox='0 0 20 20'>
						<path
							fillRule='evenodd'
							d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z'
							clipRule='evenodd'
						/>
					</svg>
					{errors[name]}
				</div>
			)}
		</div>
	);

	return (
		<div className='sm:p-[30px] p-[20px] bg-[#27313D] rounded-2xl w-full lg:w-[628px] xl:w-[44%]'>
			<Formik
				initialValues={
					depositMethod === 'crypto' ? cryptoInitialValues : bankInitialValues
				}
				validationSchema={
					depositMethod === 'crypto'
						? cryptoValidationSchema
						: bankValidationSchema
				}
				onSubmit={handleSubmit}
				enableReinitialize={true}
			>
				{({
					errors,
					touched,
					isSubmitting,
					setFieldValue,
					values,
					resetForm,
				}) => {
					// Reset form when deposit method changes
					useEffect(() => {
						resetForm();
					}, [depositMethod]);

					return (
						<Form>
							{(depositMethod === 'crypto'
								? cryptoFormFields
								: bankFormFields
							).map((section, index) => (
								<React.Fragment key={index}>
									<h3 className='mb-8 2xl:text-xl text-lg font-semibold'>
										{section.section}
									</h3>
									{section.fields.map(field =>
										renderField(field, {
											errors,
											touched,
											setFieldValue,
											values,
										})
									)}
								</React.Fragment>
							))}

							<div className='mb-6 flex flex-col sm:flex-row lg:flex-row md:flex-col items-start lg:items-center justify-between 2xl:text-lg text-base font-semibold'>
								<p>Amount received in {activeCurrency.title}</p>
								<p className='text-[#98ACC5]'>
									{values.amount
										? (values.amount * 0.000034).toFixed(8)
										: '0.00000000'}{' '}
									{activeCurrency.title}
								</p>
							</div>

							<button
								type='submit'
								disabled={isSubmitting}
								className={`w-full mb-6 p-[15px] 2xl:text-xl text-base font-semibold text-center rounded-xl 
                  ${
										isSubmitting
											? 'bg-[#FF614C]/50 cursor-not-allowed'
											: 'red_button hover:bg-white hover:text-[#FF614C]'
									}
                `}
							>
								{isSubmitting ? (
									<div className='flex items-center justify-center'>
										<svg
											className='animate-spin h-5 w-5 mr-3'
											viewBox='0 0 24 24'
										>
											<circle
												className='opacity-25'
												cx='12'
												cy='12'
												r='10'
												stroke='currentColor'
												strokeWidth='4'
											/>
											<path
												className='opacity-75'
												fill='currentColor'
												d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
											/>
										</svg>
										Processing...
									</div>
								) : (
									'Register'
								)}
							</button>

							<div className='mb-3 flex items-center justify-between 2xl:text-lg text-base font-semibold'>
								<p>Minimal withdraw amount</p>
								<p className='text-[#98ACC5]'>$100.00</p>
							</div>

							<div className='flex items-center justify-between 2xl:text-lg text-base font-semibold'>
								<p>Fee</p>
								<p className='text-[#98ACC5]'>no comission</p>
							</div>
						</Form>
					);
				}}
			</Formik>
		</div>
	);
};

export default WithdrawDetails;
