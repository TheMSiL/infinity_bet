import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import * as Yup from 'yup';
import form_img from '../../assets/authorize/authorize_img.png';
import form_imgLogin from '../../assets/authorize/login_img.png';
import snow_bottom from '../../assets/authorize/snow_bottom.png';
import logo from '../../assets/logo.svg';
import snow_TR from '../../assets/main_slider/snow_t-r.png';

const form_itemsAUTH = [
	{
		img: (
			<svg
				width='15'
				height='12'
				viewBox='0 0 15 12'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M15 3.456V9.5625C15 10.1851 14.7618 10.7841 14.3342 11.2367C13.9067 11.6892 13.3221 11.961 12.7005 11.9963L12.5625 12H2.4375C1.8149 12 1.21588 11.7618 0.763327 11.3342C0.310775 10.9067 0.038999 10.3221 0.00375009 9.7005L0 9.5625V3.456L7.239 7.248C7.31953 7.29018 7.40909 7.31222 7.5 7.31222C7.59091 7.31222 7.68047 7.29018 7.761 7.248L15 3.456ZM2.4375 1.77038e-08H12.5625C13.1667 -7.2761e-05 13.7494 0.224247 14.1975 0.62945C14.6457 1.03465 14.9274 1.59186 14.988 2.193L7.5 6.1155L0.012 2.193C0.0701425 1.61573 0.332287 1.07814 0.751312 0.676847C1.17034 0.275557 1.71876 0.0368902 2.298 0.0037501L2.4375 1.77038e-08Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Email',
		type: 'email',
		name: 'email',
	},
	{
		img: (
			<svg
				width='12'
				height='15'
				viewBox='0 0 12 15'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M6 11.4286C6.39782 11.4286 6.77936 11.2781 7.06066 11.0102C7.34196 10.7422 7.5 10.3789 7.5 10C7.5 9.62112 7.34196 9.25776 7.06066 8.98985C6.77936 8.72194 6.39782 8.57143 6 8.57143C5.60218 8.57143 5.22064 8.72194 4.93934 8.98985C4.65804 9.25776 4.5 9.62112 4.5 10C4.5 10.3789 4.65804 10.7422 4.93934 11.0102C5.22064 11.2781 5.60218 11.4286 6 11.4286ZM10.5 5C10.8978 5 11.2794 5.15051 11.5607 5.41842C11.842 5.68633 12 6.04969 12 6.42857V13.5714C12 13.9503 11.842 14.3137 11.5607 14.5816C11.2794 14.8495 10.8978 15 10.5 15H1.5C1.10218 15 0.720644 14.8495 0.43934 14.5816C0.158035 14.3137 0 13.9503 0 13.5714V6.42857C0 6.04969 0.158035 5.68633 0.43934 5.41842C0.720644 5.15051 1.10218 5 1.5 5H2.25V3.57143C2.25 2.62423 2.64509 1.71582 3.34835 1.04605C4.05161 0.376274 5.00544 0 6 0C6.49246 0 6.98009 0.0923778 7.43506 0.271859C7.89003 0.45134 8.30343 0.714409 8.65165 1.04605C8.99987 1.37769 9.27609 1.7714 9.46455 2.2047C9.653 2.63801 9.75 3.10242 9.75 3.57143V5H10.5ZM6 1.42857C5.40326 1.42857 4.83097 1.65434 4.40901 2.0562C3.98705 2.45806 3.75 3.00311 3.75 3.57143V5H8.25V3.57143C8.25 3.00311 8.01295 2.45806 7.59099 2.0562C7.16903 1.65434 6.59674 1.42857 6 1.42857Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Password',
		type: 'password',
		name: 'password',
	},
	{
		img: (
			<svg
				width='12'
				height='15'
				viewBox='0 0 12 15'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M6 11.4286C6.39782 11.4286 6.77936 11.2781 7.06066 11.0102C7.34196 10.7422 7.5 10.3789 7.5 10C7.5 9.62112 7.34196 9.25776 7.06066 8.98985C6.77936 8.72194 6.39782 8.57143 6 8.57143C5.60218 8.57143 5.22064 8.72194 4.93934 8.98985C4.65804 9.25776 4.5 9.62112 4.5 10C4.5 10.3789 4.65804 10.7422 4.93934 11.0102C5.22064 11.2781 5.60218 11.4286 6 11.4286ZM10.5 5C10.8978 5 11.2794 5.15051 11.5607 5.41842C11.842 5.68633 12 6.04969 12 6.42857V13.5714C12 13.9503 11.842 14.3137 11.5607 14.5816C11.2794 14.8495 10.8978 15 10.5 15H1.5C1.10218 15 0.720644 14.8495 0.43934 14.5816C0.158035 14.3137 0 13.9503 0 13.5714V6.42857C0 6.04969 0.158035 5.68633 0.43934 5.41842C0.720644 5.15051 1.10218 5 1.5 5H2.25V3.57143C2.25 2.62423 2.64509 1.71582 3.34835 1.04605C4.05161 0.376274 5.00544 0 6 0C6.49246 0 6.98009 0.0923778 7.43506 0.271859C7.89003 0.45134 8.30343 0.714409 8.65165 1.04605C8.99987 1.37769 9.27609 1.7714 9.46455 2.2047C9.653 2.63801 9.75 3.10242 9.75 3.57143V5H10.5ZM6 1.42857C5.40326 1.42857 4.83097 1.65434 4.40901 2.0562C3.98705 2.45806 3.75 3.00311 3.75 3.57143V5H8.25V3.57143C8.25 3.00311 8.01295 2.45806 7.59099 2.0562C7.16903 1.65434 6.59674 1.42857 6 1.42857Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Repeat password',
		type: 'password',
		name: 'confirm_password',
	},
	{
		img: (
			<svg
				width='16'
				height='15'
				viewBox='0 0 16 15'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M5.86182 3.06517e-05C4.48727 -0.00744317 3.14909 1.35279 3.76 3.04188H1.45455C1.06878 3.04188 0.698807 3.19936 0.426027 3.47968C0.153246 3.76001 0 4.14021 0 4.53664V6.03141C0 6.22963 0.0766231 6.41973 0.213013 6.55989C0.349403 6.70005 0.534388 6.77879 0.727273 6.77879H7.27273V4.53664H8.72727V6.77879H15.2727C15.4656 6.77879 15.6506 6.70005 15.787 6.55989C15.9234 6.41973 16 6.22963 16 6.03141V4.53664C16 4.14021 15.8468 3.76001 15.574 3.47968C15.3012 3.19936 14.9312 3.04188 14.5455 3.04188H12.24C13.0909 0.597937 9.89091 -1.12852 8.41455 0.979102L8 1.54711L7.58545 0.964154C7.12727 0.298984 6.49455 0.00750448 5.86182 3.06517e-05ZM5.81818 1.54711C6.46545 1.54711 6.79273 2.35429 6.33455 2.82514C5.87636 3.29599 5.09091 2.95967 5.09091 2.2945C5.09091 2.09628 5.16753 1.90618 5.30392 1.76602C5.44031 1.62585 5.6253 1.54711 5.81818 1.54711ZM10.1818 1.54711C10.8291 1.54711 11.1564 2.35429 10.6982 2.82514C10.24 3.29599 9.45455 2.95967 9.45455 2.2945C9.45455 2.09628 9.53117 1.90618 9.66756 1.76602C9.80395 1.62585 9.98893 1.54711 10.1818 1.54711ZM0.727273 7.52617V13.5052C0.727273 13.9017 0.880519 14.2819 1.1533 14.5622C1.42608 14.8425 1.79605 15 2.18182 15H13.8182C14.204 15 14.5739 14.8425 14.8467 14.5622C15.1195 14.2819 15.2727 13.9017 15.2727 13.5052V7.52617H8.72727V13.5052H7.27273V7.52617H0.727273Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Promo code (optional)',
		type: 'text',
		name: 'promo',
	},
];

const form_itemsLOGIN = [
	{
		img: (
			<svg
				width='15'
				height='12'
				viewBox='0 0 15 12'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M15 3.456V9.5625C15 10.1851 14.7618 10.7841 14.3342 11.2367C13.9067 11.6892 13.3221 11.961 12.7005 11.9963L12.5625 12H2.4375C1.8149 12 1.21588 11.7618 0.763327 11.3342C0.310775 10.9067 0.038999 10.3221 0.00375009 9.7005L0 9.5625V3.456L7.239 7.248C7.31953 7.29018 7.40909 7.31222 7.5 7.31222C7.59091 7.31222 7.68047 7.29018 7.761 7.248L15 3.456ZM2.4375 1.77038e-08H12.5625C13.1667 -7.2761e-05 13.7494 0.224247 14.1975 0.62945C14.6457 1.03465 14.9274 1.59186 14.988 2.193L7.5 6.1155L0.012 2.193C0.0701425 1.61573 0.332287 1.07814 0.751312 0.676847C1.17034 0.275557 1.71876 0.0368902 2.298 0.0037501L2.4375 1.77038e-08Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Email',
		type: 'email',
		name: 'email_login',
	},
	{
		img: (
			<svg
				width='12'
				height='15'
				viewBox='0 0 12 15'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					id='Vector'
					d='M6 11.4286C6.39782 11.4286 6.77936 11.2781 7.06066 11.0102C7.34196 10.7422 7.5 10.3789 7.5 10C7.5 9.62112 7.34196 9.25776 7.06066 8.98985C6.77936 8.72194 6.39782 8.57143 6 8.57143C5.60218 8.57143 5.22064 8.72194 4.93934 8.98985C4.65804 9.25776 4.5 9.62112 4.5 10C4.5 10.3789 4.65804 10.7422 4.93934 11.0102C5.22064 11.2781 5.60218 11.4286 6 11.4286ZM10.5 5C10.8978 5 11.2794 5.15051 11.5607 5.41842C11.842 5.68633 12 6.04969 12 6.42857V13.5714C12 13.9503 11.842 14.3137 11.5607 14.5816C11.2794 14.8495 10.8978 15 10.5 15H1.5C1.10218 15 0.720644 14.8495 0.43934 14.5816C0.158035 14.3137 0 13.9503 0 13.5714V6.42857C0 6.04969 0.158035 5.68633 0.43934 5.41842C0.720644 5.15051 1.10218 5 1.5 5H2.25V3.57143C2.25 2.62423 2.64509 1.71582 3.34835 1.04605C4.05161 0.376274 5.00544 0 6 0C6.49246 0 6.98009 0.0923778 7.43506 0.271859C7.89003 0.45134 8.30343 0.714409 8.65165 1.04605C8.99987 1.37769 9.27609 1.7714 9.46455 2.2047C9.653 2.63801 9.75 3.10242 9.75 3.57143V5H10.5ZM6 1.42857C5.40326 1.42857 4.83097 1.65434 4.40901 2.0562C3.98705 2.45806 3.75 3.00311 3.75 3.57143V5H8.25V3.57143C8.25 3.00311 8.01295 2.45806 7.59099 2.0562C7.16903 1.65434 6.59674 1.42857 6 1.42857Z'
					fill='#364250'
				/>
			</svg>
		),
		placeholder: 'Password',
		type: 'password',
		name: 'password_login',
		reset: true,
	},
];

const validationSchemaAuth = Yup.object({
	email: Yup.string().email('Invalid email address').required('Required'),
	password: Yup.string()
		.min(6, 'Password must be at least 6 characters')
		.required('Required'),
	confirm_password: Yup.string()
		.oneOf([Yup.ref('password'), null], 'Passwords must match')
		.required('Required'),
});

const validationSchemaLogin = Yup.object({
	email_login: Yup.string().email('Invalid email address').required('Required'),
	password_login: Yup.string()
		.min(6, 'Password must be at least 6 characters')
		.required('Required'),
});

const Authorize = () => {
	const [isChecked, setIsChecked] = useState(false);
	const [formType, setFormType] = useState('Auth');

	const validationSchema =
		formType === 'Auth' ? validationSchemaAuth : validationSchemaLogin;

	const formItems = formType === 'Auth' ? form_itemsAUTH : form_itemsLOGIN;

	return (
		<div className='overlay_auth lg:bg-[#1A1F25]'>
			<NavLink
				to='/'
				className='flex items-center pt-5 pl-5 gap-3 w-[290px] flex-shrink-0'
			>
				<img className='logo cursor-pointer' src={logo} alt='logo' />
				<p className='text-[#FF614C] font-bold text-xl font-syne'>
					Infinity Bet
				</p>
			</NavLink>
			<div className='w-full authorize_content lg:pt-0 pt-[60px]'>
				<Formik
					initialValues={{
						email: '',
						password: '',
						confirm_password: '',
						email_login: '',
						password_login: '',
					}}
					validationSchema={validationSchema}
					onSubmit={values => {
						// Обработка отправки формы
						console.log(values);
					}}
				>
					{({ setFieldValue, resetForm }) => (
						<Form
							className={`flex lg:flex-row flex-col items-start justify-end bg-transparent authorize_bg mx-auto w-full relative ${
								formType === 'Auth'
									? 'max-w-[940px]'
									: 'max-w-[860px] min-h-[412px]'
							}`}
						>
							{/* Snow images */}
							<img
								src={snow_TR}
								className='absolute lg:block hidden top-[-12px] right-[-22px]'
								alt='snow_top_right'
							/>
							<img
								src={formType === 'Auth' ? form_img : form_imgLogin}
								className='lg:absolute mx-auto lg:mx-0 relative bottom-[-35px] lg:bottom-[10px] left-0 z-[1]'
								alt='form_img'
							/>
							<img
								src={snow_bottom}
								className='lg:absolute mx-auto lg:mx-0 static bottom-[-37px] left-0 z-[2]'
								alt='snow_bottom'
							/>

							{/* Form content */}
							<div
								className={`${
									formType === 'Auth'
										? 'py-[40px] pr-0 lg:pr-[50px] mx-auto lg:mx-0 max-w-[600px] lg:max-w-[420px] w-full'
										: 'lg:py-[60px] py-[40px] pr-0 lg:pr-[50px] mx-auto lg:mx-0 max-w-[600px] lg:max-w-[420px] w-full'
								}`}
							>
								<h2 className='text-3xl font-bold mb-2'>
									{formType === 'Auth' ? 'Register' : 'Log In'}
								</h2>
								<div className='flex flex-col w-full lg:w-[362px]'>
									{/* Form fields */}
									{formItems.map(item => (
										<div key={item.name}>
											<div className='w-full mt-4 relative flex auth_input-cont items-center gap-4 bg-[#232c37] border border-[#364250] h-[46px] rounded-xl py-[15px] px-3'>
												<div className='flex-shrink-0'>{item.img}</div>
												<Field
													name={item.name}
													type={item.type}
													placeholder={item.placeholder}
													className='w-full bg-transparent placeholder:text-[#9CAEC3] focus:placeholder:text-white text-white'
												/>
												{item.reset && (
													<span className='absolute text-[#6E87A5] hover:text-[#FF614C] cursor-pointer z-[10] font-medium right-3 top-[13px] text-sm'>
														Forgot password?
													</span>
												)}
											</div>
											<ErrorMessage
												name={item.name}
												component='div'
												className='text-[#FF614C] text-sm mt-2'
											/>
										</div>
									))}

									{/* Terms & Conditions */}
									{formType === 'Auth' && (
										<div className='flex items-start mt-4 gap-3'>
											<div className='pt-1'>
												<svg
													xmlns='http://www.w3.org/2000/svg'
													width='16'
													height='16'
													viewBox='0 0 16 16'
													fill='none'
													className='cursor-pointer flex-shrink-0'
													onClick={() => setIsChecked(!isChecked)}
												>
													<rect
														x='0.5'
														y='0.5'
														width='15'
														height='15'
														rx='1.5'
														fill='#232C37'
														stroke='#FF614C'
													/>
													{isChecked && (
														<path
															d='M6.10397 10.2539L12.6808 4.21381C12.836 4.07127 13.017 4 13.224 4C13.4309 4 13.612 4.07127 13.7672 4.21381C13.9224 4.35635 14 4.52573 14 4.72196C14 4.91819 13.9224 5.08733 13.7672 5.2294L6.64718 11.7862C6.49198 11.9287 6.31091 12 6.10397 12C5.89703 12 5.71596 11.9287 5.56075 11.7862L2.22385 8.7216C2.06865 8.57906 1.99415 8.40992 2.00036 8.21416C2.00657 8.01841 2.08753 7.84903 2.24325 7.70601C2.39898 7.563 2.58341 7.49173 2.79656 7.4922C3.00971 7.49268 3.19388 7.56395 3.34909 7.70601L6.10397 10.2539Z'
															fill='#FF614C'
														/>
													)}
												</svg>
											</div>
											<p className='text-[#6E87A5] font-semibold text-sm'>
												I agree to the User Agreement & confirm I am at least 18
												years old
											</p>
										</div>
									)}

									{/* Submit Button */}
									<button
										type='submit'
										className='h-[46px] py-[15px] font-semibold w-full rounded-xl cursor-pointer hover:bg-transparent border border-transparent hover:border-[#FF614C] bg-[#FF614C] red_shadow flex items-center justify-center my-4'
									>
										{formType === 'Auth' ? 'Register' : 'Login'}
									</button>

									{/* Toggle Form */}
									<div className='font-medium text-[#6E87A5] text-center'>
										{formType === 'Auth' ? (
											<>
												Already have an account?{' '}
												<span
													onClick={() => {
														resetForm();
														setIsChecked(false);
														setFormType('Login');
													}}
													className='cursor-pointer text-white'
												>
													Login
												</span>
											</>
										) : (
											<>
												Don’t have an account?{' '}
												<span
													onClick={() => {
														resetForm();
														setIsChecked(false);
														setFormType('Auth');
													}}
													className='cursor-pointer text-white'
												>
													Register
												</span>
											</>
										)}
									</div>
								</div>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

export default Authorize;
