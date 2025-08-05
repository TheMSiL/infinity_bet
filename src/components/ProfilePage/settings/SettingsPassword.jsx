import { Field, Form, Formik } from 'formik';
import { useState } from 'react';
import * as Yup from 'yup';

const passwordUpdateItems = [
	{
		label: 'Old password',
		name: 'old_password',
		placeholder: '**********',
		readOnly: true,
	},
	{
		label: 'New password',
		name: 'new_password',
		placeholder: 'Enter your new password',
	},
	{
		label: 'Repeat new password',
		name: 'repeat_password',
		placeholder: 'Repeat new password',
	},
];

const passwordSchema = Yup.object().shape({
	new_password: Yup.string()
		.min(8, 'Password must be at least 8 characters')
		.matches(
			/^[A-Za-z0-9]+$/,
			'Password must contain only Latin letters and numbers'
		) // Только латиница и цифры
		.required('Required'),
	repeat_password: Yup.string()
		.oneOf([Yup.ref('new_password')], 'Passwords must match')
		.required('Required'),
});

const SettingsPassword = () => {
	const [passwordVisible, setPasswordVisible] = useState({});

	const togglePasswordVisibility = field => {
		setPasswordVisible(prev => ({ ...prev, [field]: !prev[field] }));
	};
	return (
		<div className='xl:p-[30px] p-5 rounded-2xl bg-[#27313D]'>
			<h3 className='lg:text-2xl text-xl mb-8 font-semibold'>
				Password update
			</h3>
			<Formik
				initialValues={{
					old_password: '',
					new_password: '',
					repeat_password: '',
				}}
				validationSchema={passwordSchema}
				onSubmit={(values, { resetForm }) => {
					console.log('Password Data:', values);
					resetForm();
				}}
			>
				{({ errors, touched }) => (
					<Form className='flex flex-col gap-4'>
						{passwordUpdateItems.map(item => (
							<div key={item.name}>
								<label className='mb-3 block' htmlFor={item.name}>
									{item.label}
								</label>
								<div className='flex items-center gap-3 2xl:gap-5 w-full p-[15px] bg-[#232C37] rounded-xl border border-[#364250]'>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										width='12'
										height='15'
										viewBox='0 0 12 15'
										fill='none'
										className='flex-shrink-0'
									>
										<path
											d='M6 11.4286C6.39782 11.4286 6.77936 11.2781 7.06066 11.0102C7.34196 10.7422 7.5 10.3789 7.5 10C7.5 9.62112 7.34196 9.25776 7.06066 8.98985C6.77936 8.72194 6.39782 8.57143 6 8.57143C5.60218 8.57143 5.22064 8.72194 4.93934 8.98985C4.65804 9.25776 4.5 9.62112 4.5 10C4.5 10.3789 4.65804 10.7422 4.93934 11.0102C5.22064 11.2781 5.60218 11.4286 6 11.4286ZM10.5 5C10.8978 5 11.2794 5.15051 11.5607 5.41842C11.842 5.68633 12 6.04969 12 6.42857V13.5714C12 13.9503 11.842 14.3137 11.5607 14.5816C11.2794 14.8495 10.8978 15 10.5 15H1.5C1.10218 15 0.720644 14.8495 0.43934 14.5816C0.158035 14.3137 0 13.9503 0 13.5714V6.42857C0 6.04969 0.158035 5.68633 0.43934 5.41842C0.720644 5.15051 1.10218 5 1.5 5H2.25V3.57143C2.25 2.62423 2.64509 1.71582 3.34835 1.04605C4.05161 0.376274 5.00544 0 6 0C6.49246 0 6.98009 0.0923778 7.43506 0.271859C7.89003 0.45134 8.30343 0.714409 8.65165 1.04605C8.99987 1.37769 9.27609 1.7714 9.46455 2.2047C9.653 2.63801 9.75 3.10242 9.75 3.57143V5H10.5ZM6 1.42857C5.40326 1.42857 4.83097 1.65434 4.40901 2.0562C3.98705 2.45806 3.75 3.00311 3.75 3.57143V5H8.25V3.57143C8.25 3.00311 8.01295 2.45806 7.59099 2.0562C7.16903 1.65434 6.59674 1.42857 6 1.42857Z'
											fill='#364250'
										/>
									</svg>
									<Field
										name={item.name}
										placeholder={item.placeholder}
										className='w-full bg-transparent placeholder:text-[#9CAEC3]  placeholder:text-sm 2xl:placeholder:text-sm'
										readOnly={item.readOnly}
										type={passwordVisible[item.name] ? 'text' : 'password'}
									/>
									{!item.readOnly && (
										<svg
											xmlns='http://www.w3.org/2000/svg'
											width='20'
											height='14'
											viewBox='0 0 20 14'
											fill='none'
											className='cursor-pointer flex-shrink-0'
											onClick={() => togglePasswordVisibility(item.name)}
										>
											<path
												d='M19.8207 6.43C19.7377 6.311 17.7587 3.486 15.0277 1.555C13.6117 0.552 11.8257 0 9.9997 0C8.1737 0 6.3887 0.552 4.9697 1.555C2.2387 3.486 0.261702 6.311 0.178702 6.43C0.0623546 6.5975 0 6.79656 0 7.0005C0 7.20444 0.0623546 7.4035 0.178702 7.571C0.261702 7.69 2.2387 10.515 4.9697 12.446C6.3887 13.448 8.1747 14 9.9997 14C11.8247 14 13.6117 13.448 15.0277 12.445C17.7587 10.514 19.7377 7.689 19.8207 7.57C19.9368 7.4026 19.9991 7.20373 19.9991 7C19.9991 6.79627 19.9368 6.5974 19.8207 6.43ZM9.9997 10.5C8.0657 10.5 6.4997 8.93 6.4997 7C6.4997 5.066 8.0657 3.5 9.9997 3.5C11.9297 3.5 13.4997 5.066 13.4997 7C13.4997 8.93 11.9297 10.5 9.9997 10.5ZM11.9997 7C11.9997 8.102 11.1017 9 9.9997 9C9.60414 9 9.21746 8.8827 8.88856 8.66294C8.55966 8.44318 8.30332 8.13082 8.15194 7.76537C8.00057 7.39991 7.96096 6.99778 8.03813 6.60982C8.1153 6.22186 8.30578 5.86549 8.58549 5.58579C8.86519 5.30608 9.22156 5.1156 9.60952 5.03843C9.99748 4.96126 10.3996 5.00087 10.7651 5.15224C11.1305 5.30362 11.4429 5.55996 11.6626 5.88886C11.8824 6.21776 11.9997 6.60444 11.9997 7Z'
												fill='#364250'
											/>
										</svg>
									)}
								</div>
								{errors[item.name] && touched[item.name] && (
									<div className='text-red-500 mt-1 text-sm'>
										{errors[item.name]}
									</div>
								)}
							</div>
						))}
						<button
							type='submit'
							className='red_button mt-2 p-[15px] text-center font-semibold'
						>
							Update
						</button>
					</Form>
				)}
			</Formik>
		</div>
	);
};

export default SettingsPassword;
