import avatar from '../../../assets/menu_logo.png';

const balance = 185231.23;

const ProfileInfo = ({ setActiveNav }) => {
	const [integerPart, decimalPart] = balance.toFixed(2).split('.');

	return (
		<div className='sm:p-[30px] p-[20px] bg-[#27313D] rounded-2xl border border-transparent hover:border-[#FF614c]'>
			<div className='flex xl:items-center xl:flex-row flex-col gap-3 xl:gap-5 justify-between mb-4 pb-4 border-b border-b-[#374556]'>
				<div className='flex  items-center gap-5'>
					<img className='w-10 h-10 2xl:w-[50px] 2xl:h-[50px]' src={avatar} />
					<p className='font-semibold 2xl:text-lg text-base lg:text-sm xl:text-base xl:max-w-[250px] overflow-hidden text-ellipsis'>
						chama_pereira777@gmail.com
					</p>
				</div>
				<button className='flex items-center group text-base 2xl:text-lg gap-[6px] font-semibold text-[#FF614C] hover:text-white'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='15'
						height='17'
						viewBox='0 0 15 17'
						fill='none'
						className='group-hover:fill-white fill-[#FF614C]'
					>
						<path
							fillRule='evenodd'
							clipRule='evenodd'
							d='M7.37956 14.2924V15.1396C7.37956 15.819 7.04527 16.4056 6.46437 16.7452C6.18489 16.9087 5.87295 16.9998 5.54954 17C5.22583 17.0002 4.91399 16.9088 4.63431 16.7452L0.915193 14.5703C0.334228 14.2306 0 13.6442 0 12.9647V1.85399C0 0.831637 0.82108 0 1.83039 0H10.0212C11.0306 0 11.8517 0.831571 11.8517 1.85399V4.1961C11.8517 4.53208 11.5824 4.80488 11.2507 4.80488C10.9189 4.80488 10.6498 4.53212 10.6498 4.1961V1.85399C10.6498 1.50294 10.3678 1.21729 10.0212 1.21729H2.84392L6.46437 3.33488C7.04507 3.67455 7.37956 4.26092 7.37956 4.94015V13.075H10.0212C10.3678 13.075 10.6498 12.7895 10.6498 12.4384V10.3853C10.6498 10.0491 10.9188 9.77651 11.2507 9.77651C11.5826 9.77651 11.8517 10.0491 11.8517 10.3853V12.4384C11.8517 13.4609 11.0306 14.2924 10.0212 14.2924H7.37956ZM12.9484 7.75484L12.2865 8.42524C12.0518 8.66294 12.0519 9.0483 12.2865 9.28603C12.3995 9.40052 12.5517 9.46413 12.7114 9.46413C12.8713 9.46413 13.0234 9.40068 13.1365 9.28603L14.824 7.57647C15.0586 7.33881 15.0587 6.95365 14.824 6.71598L13.1365 5.00669C12.9018 4.76896 12.5213 4.76906 12.2865 5.00666C12.0519 5.24412 12.052 5.62965 12.2865 5.86718L12.9484 6.53742H8.51451C8.18248 6.53742 7.91362 6.80995 7.91362 7.14623C7.91362 7.48251 8.18252 7.75487 8.51451 7.75487H12.9484V7.75484Z'
						/>
					</svg>
					<span>Logout</span>
				</button>
			</div>
			<div className='flex xl:flex-row flex-col xl:items-center 2xl:gap-24 gap-3 xl:gap-8'>
				<div className='flex flex-row xl:flex-col items-center xl:gap-1 gap-8 font-semibold'>
					<span className='text-sm 2xl:text-base text-[#758AA3]'>
						Your balance
					</span>
					<p className='2xl:text-xl text-lg'>
						$ {integerPart}
						<span className='text-[#485565]'>.{decimalPart}</span>
					</p>
				</div>
				<div className='flex items-center gap-8'>
					<button
						onClick={() => setActiveNav('deposit')}
						className='font-semibold text-base text-[#25CF30] 2xl:text-lg flex items-center gap-[10px] group hover:text-[#FF614C]'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='24'
							height='25'
							viewBox='0 0 24 25'
							fill='none'
							className='group-hover:fill-[#FF614C] fill-[#25CF30]'
						>
							<path d='M17.8795 2.70068H6.12046C3.84854 2.70068 2 4.54901 2 6.82094V18.5804C2 20.8524 3.84854 22.7007 6.12046 22.7007H17.8795C20.1515 22.7007 22 20.8524 22 18.5804V6.82094C22 4.54901 20.1515 2.70068 17.8795 2.70068ZM16.6304 13.7037H13.2903C13.1122 13.7037 12.9677 13.8482 12.9677 14.0263V17.3663C12.9677 17.9 12.5334 18.3341 12 18.3341C11.4666 18.3341 11.0323 17.9 11.0323 17.3663V14.0263C11.0323 13.8482 10.8878 13.7037 10.7097 13.7037H7.36962C6.83619 13.7037 6.40188 13.2696 6.40188 12.736C6.40188 12.2023 6.83619 11.768 7.36962 11.768H10.7097C10.8878 11.768 11.0323 11.6235 11.0323 11.4454V8.10517C11.0323 7.57153 11.4666 7.13743 12 7.13743C12.5334 7.13743 12.9677 7.57153 12.9677 8.10517V11.4454C12.9677 11.6235 13.1122 11.768 13.2903 11.768H16.6304C17.1638 11.768 17.5981 12.2021 17.5981 12.7358C17.5981 13.2694 17.1638 13.7037 16.6304 13.7037Z' />
						</svg>
						<span>Deposit</span>
					</button>
					<button
						onClick={() => setActiveNav('withdraw')}
						className='font-semibold text-base text-[#25CF30] 2xl:text-lg flex items-center gap-[10px] group hover:text-[#FF614C]'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='24'
							height='25'
							viewBox='0 0 24 25'
							fill='none'
							className='group-hover:fill-[#FF614C] fill-[#25CF30]'
						>
							<rect x='2' y='2.70068' width='20' height='20' rx='4' />
							<rect
								x='6'
								y='11.7007'
								width='12'
								height='2'
								rx='1'
								fill='#27313D'
							/>
						</svg>
						<span>Withdraw</span>
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProfileInfo;
