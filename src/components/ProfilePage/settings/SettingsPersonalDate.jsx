import { Field, Form, Formik } from 'formik';
import { NavLink } from 'react-router-dom';
import * as Yup from 'yup';
import useAppContext from '../../../hooks/useAppContext';

const personalDataItems = [
	{ label: 'Your first name', name: 'first_name', value: 'Mark' },
	{ label: 'Your last name', name: 'last_name', value: 'Jones' },
	{ label: 'Your country', name: 'country', value: 'England' },
	{
		label: 'Your birth date',
		name: 'birth_date',
		value: '24 / 11 / 1990',
	},
];

const personalDataSchema = Yup.object().shape({
	first_name: Yup.string()
		.matches(/^[A-Za-z]+$/, 'Only letters are allowed')
		.required('Required'),
	last_name: Yup.string()
		.matches(/^[A-Za-z]+$/, 'Only letters are allowed')
		.required('Required'),
	country: Yup.string().required('Required'),
	birth_date: Yup.string()
		.matches(
			/^\d{2} \/ \d{2} \/ \d{4}$/,
			'Invalid date format (dd / mm / yyyy)'
		)
		.required('Required'),
});

const SettingsPersonalDate = () => {
	const { isVerificated } = useAppContext();

	return (
		<div className='xl:p-[30px] p-5 rounded-2xl bg-[#27313D]'>
			<h3 className='lg:text-2xl text-xl mb-8 font-semibold'>Personal data</h3>
			{!isVerificated ? (
				<div className='flex flex-col lg:mt-20 py-10 gap-6 items-center'>
					<svg
						width='60'
						height='60'
						viewBox='0 0 60 60'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M22.726 47.5147C22.4187 46.8981 21.8833 46.8356 21.6667 46.8356C21.45 46.8356 20.9146 46.897 20.6229 47.4804L19.824 49.0783C19.1604 50.4095 17.2167 50.2627 16.7531 48.8606L15 43.6033L13.8948 46.9241C13.2812 48.7637 11.5635 50.0002 9.62396 50.0002H8.33333C7.4125 50.0002 6.66667 49.2543 6.66667 48.3335C6.66667 47.4127 7.4125 46.6668 8.33333 46.6668H9.62396C10.1271 46.6668 10.5729 46.346 10.7323 45.8689L12.6271 40.1772C12.9708 39.1554 13.9229 38.4679 15 38.4679C16.0771 38.4679 17.0292 39.1543 17.3719 40.1772L18.8177 44.5147C20.875 42.8283 24.449 43.5043 25.6927 45.9897C25.8896 46.3835 26.2646 46.6095 26.6677 46.6418V38.0877L40.001 24.8491V20.0002H25.8333C24.4583 20.0002 23.3333 18.8752 23.3333 17.5002V3.3335H2.5C1.11458 3.3335 0 4.44808 0 5.8335V54.1668C0 55.5522 1.11458 56.6668 2.5 56.6668H37.5C38.8854 56.6668 40 55.5522 40 54.1668V50.0002L26.6667 49.9887C24.9875 49.9564 23.4812 49.022 22.726 47.5147ZM40 16.0314C40 15.3752 39.7396 14.7397 39.2708 14.271L29.0729 4.06266C28.6042 3.59391 27.9687 3.3335 27.3021 3.3335H26.6667V16.6668H40V16.0314ZM30 39.4752V46.6668H37.1865L54.0281 29.7106L46.9573 22.6397L30 39.4752ZM59.2229 20.7637L55.9031 17.4439C54.8677 16.4085 53.1875 16.4085 52.1521 17.4439L49.3135 20.2825L56.3844 27.3533L59.2229 24.5147C60.2594 23.4793 60.2594 21.7991 59.2229 20.7637Z'
							fill='#6F7D9D'
							fillOpacity='0.4'
						></path>
					</svg>
					<p className='font-medium text-[#758AA3] text-center 2xl:text-lg text-base'>
						Your data is not filled in, please <br/> go to the{' '}
						<NavLink
							to='/profile/verification'
							className='text-white font-semibold hover:text-[#FF614C]'
						>
							Verification page
						</NavLink>{' '}
						to fill it in.
					</p>
				</div>
			) : (
				<Formik
					initialValues={personalDataItems.reduce(
						(acc, item) => ({ ...acc, [item.name]: item.value }),
						{}
					)}
					validationSchema={personalDataSchema}
					onSubmit={(values, { resetForm }) => {
						console.log('Personal Data:', values);
						resetForm();
					}}
				>
					{({ values, handleChange, errors, touched }) => (
						<Form className='flex flex-col gap-4'>
							{personalDataItems.map(item => (
								<div key={item.name}>
									<label
										className='mb-3 2xl:text-base text-sm block'
										htmlFor={item.name}
									>
										{item.label}
									</label>
									<Field
										name={item.name}
										value={values[item.name]}
										onChange={handleChange}
										className='w-full p-[15px] bg-[#232C37] rounded-xl border border-[#364250] placeholder:text-sm 2xl:placeholder:text-sm'
										type='text'
									/>
									{errors[item.name] && touched[item.name] && (
										<div className='text-red-500 text-sm mt-1'>
											{errors[item.name]}
										</div>
									)}
								</div>
							))}
							<button
								type='submit'
								className='red_button p-[15px] mt-2 text-center font-semibold'
							>
								Update
							</button>
						</Form>
					)}
				</Formik>
			)}
		</div>
	);
};

export default SettingsPersonalDate;
