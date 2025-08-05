import { useState } from 'react';
import { languages } from '../../../data';
import useAppContext from '../../../hooks/useAppContext';
import Overlay from '../../general/Overlay';
import LangModal from './LangModal';
import SupportModal from './SupportModal';

const FooterTop = () => {
	const [showLangModal, setShowLangModal] = useState(false);
	const [showSupportModal, setShowSupportModal] = useState(false);

	const { isAsideOpen } = useAppContext();

	const [supportType, setSupportType] = useState('support');
	const [activeLang, setActiveLang] = useState(
		languages.find(language => language.title === 'English')
	);

	const handleCloseSupportModal = () => {
		setShowSupportModal(false);
	};

	const handleCloseModal = () => {
		setShowLangModal(false);
	};

	return (
		<>
			<div
				className={`flex flex-col ${
					isAsideOpen ? 'xl:flex-row' : 'lg:flex-row'
				} sm:items-center justify-between gap-2 pb-4 sm:pb-10 border-b border-b-[#3b4450]`}
			>
				<div
					className={`flex flex-col sm:items-center justify-between mb-5 sm:mb-0 gap-5 ${
						isAsideOpen ? 'lg:gap-5 lg:flex-row' : 'lg:gap-10 sm:flex-row'
					}`}
				>
					<div
						onClick={() => {
							setShowSupportModal(!showSupportModal);
							setSupportType('support');
						}}
						className='cursor-pointer flex gap-2 items-center border border-transparent hover:border-green-400 sm:py-3 py-1 px-1 w-fit sm:px-4  rounded-[12px]'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='46'
							height='46'
							viewBox='0 0 46 46'
							fill='none'
						>
							<circle cx='23' cy='23' r='23' fill='#232931' />
							<g filter='url(#filter0_d_44_2704)'>
								<path
									d='M17.5417 19.4282C17.5417 18.1021 18.0641 16.8303 18.9939 15.8926C19.9238 14.9549 21.185 14.4281 22.5 14.4281C23.815 14.4281 25.0762 14.9549 26.0061 15.8926C26.9359 16.8303 27.4583 18.1021 27.4583 19.4282C27.4583 19.6176 27.533 19.7993 27.6658 19.9333C27.7986 20.0672 27.9788 20.1425 28.1667 20.1425C28.3545 20.1425 28.5347 20.0672 28.6675 19.9333C28.8004 19.7993 28.875 19.6176 28.875 19.4282C28.8749 18.3318 28.5968 17.2537 28.067 16.2963C27.5373 15.3389 26.7735 14.534 25.8484 13.9582C24.9232 13.3823 23.8674 13.0546 22.7812 13.0063C21.6951 12.9579 20.6147 13.1904 19.6428 13.6818C18.6709 14.1732 17.8398 14.9071 17.2284 15.8137C16.6171 16.7202 16.2458 17.7695 16.1499 18.8615C16.0539 19.9536 16.2366 21.0523 16.6804 22.0532C17.1242 23.054 17.8145 23.9238 18.6856 24.5798C19.4326 25.1425 20.2929 25.5331 21.2059 25.7241C21.3327 26.0109 21.5497 26.2477 21.8234 26.3976C22.097 26.5476 22.4121 26.6024 22.7197 26.5537C23.0274 26.5049 23.3106 26.3552 23.5254 26.1279C23.7403 25.9005 23.8748 25.608 23.9083 25.2958C23.9417 24.9835 23.8722 24.6688 23.7104 24.4004C23.5487 24.132 23.3037 23.9249 23.0135 23.811C22.7232 23.6971 22.4038 23.6828 22.1047 23.7704C21.8056 23.858 21.5435 24.0425 21.3589 24.2955C20.272 24.0363 19.3037 23.4146 18.6109 22.5312C17.9181 21.6479 17.5414 20.5545 17.5417 19.4282ZM18.25 19.4282C18.2503 18.6397 18.4662 17.8666 18.8741 17.194C19.282 16.5213 19.8659 15.9751 20.5618 15.6155C21.2576 15.256 22.0383 15.0969 22.818 15.1559C23.5976 15.2149 24.3461 15.4896 24.9809 15.9499C25.6157 16.4101 26.1123 17.0381 26.4161 17.7646C26.7199 18.4911 26.819 19.288 26.7026 20.0677C26.5863 20.8474 26.2588 21.5796 25.7564 22.1837C25.254 22.7878 24.5961 23.2405 23.855 23.4919C23.4739 23.1738 22.9947 22.9997 22.5 22.9997C21.985 22.9997 21.5133 23.1847 21.145 23.4919C20.3012 23.2056 19.5678 22.6594 19.0484 21.9303C18.5289 21.2012 18.2497 20.326 18.25 19.4282ZM22.5 27.2856C22.8401 27.2857 23.1752 27.2036 23.4772 27.0461C23.7793 26.8886 24.0394 26.6603 24.2358 26.3803C24.4323 26.1004 24.5592 25.777 24.6059 25.4373C24.6527 25.0977 24.6179 24.7516 24.5046 24.4283H28.5208C29.1783 24.4283 29.8089 24.6917 30.2739 25.1606C30.7388 25.6294 31 26.2653 31 26.9284V27.2856C31 28.9949 29.9212 30.4406 28.3898 31.4235C26.8499 32.4121 24.7652 33 22.5 33C20.2347 33 18.1508 32.4121 16.6102 31.4235C15.0788 30.4406 14 28.9949 14 27.2856V26.9284C14 26.2653 14.2612 25.6294 14.7261 25.1606C15.1911 24.6917 15.8217 24.4283 16.4792 24.4283H17.4418C18.3477 25.3611 19.4898 26.0257 20.744 26.3498C21.1265 26.9148 21.7711 27.2856 22.5 27.2856Z'
									fill='#25CF30'
								/>
							</g>
							<defs>
								<filter
									id='filter0_d_44_2704'
									x='7.2'
									y='6.2'
									width='30.6'
									height='33.6'
									filterUnits='userSpaceOnUse'
									colorInterpolationFilters='sRGB'
								>
									<feFlood floodOpacity='0' result='BackgroundImageFix' />
									<feColorMatrix
										in='SourceAlpha'
										type='matrix'
										values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
										result='hardAlpha'
									/>
									<feOffset />
									<feGaussianBlur stdDeviation='3.4' />
									<feComposite in2='hardAlpha' operator='out' />
									<feColorMatrix
										type='matrix'
										values='0 0 0 0 0.145573 0 0 0 0 0.8125 0 0 0 0 0.190034 0 0 0 0.3 0'
									/>
									<feBlend
										mode='normal'
										in2='BackgroundImageFix'
										result='effect1_dropShadow_44_2704'
									/>
									<feBlend
										mode='normal'
										in='SourceGraphic'
										in2='effect1_dropShadow_44_2704'
										result='shape'
									/>
								</filter>
							</defs>
						</svg>
						<div className='flex flex-col'>
							<span className='font-semibold text-sm'>Support</span>
							<p>
								{' '}
								<span className='text-[#FF614C]'>Telegram</span> messenger
							</p>
						</div>
					</div>
					<div
						onClick={() => {
							setShowSupportModal(!showSupportModal);
							setSupportType('guard');
						}}
						className='cursor-pointer flex gap-2 items-center border border-transparent hover:border-green-400 sm:py-3 py-1 px-1 w-fit sm:px-5 xl:px-6 rounded-[12px]'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='46'
							height='46'
							viewBox='0 0 46 46'
							fill='none'
						>
							<circle cx='23' cy='23' r='23' fill='#232931' />
							<g filter='url(#filter0_d_44_2692)'>
								<path
									d='M23 13C19.8742 13 16.1042 13.7175 13 15.2958C13 18.7042 12.9575 27.1975 23 33C33.0425 27.1975 33 18.7042 33 15.2958C29.8958 13.7175 26.1258 13 23 13ZM22.9117 25.8575L18.7142 21.01C18.99 20.8108 20.1725 20.0575 21.0425 21.045L22.865 23.2017C22.8725 23.2008 27.6992 18.245 27.7108 18.2533C27.9158 18.07 28.2892 17.8342 28.7142 18.1692L22.9117 25.8575Z'
									fill='#25CF30'
								/>
							</g>
							<defs>
								<filter
									id='filter0_d_44_2692'
									x='6.2'
									y='6.2'
									width='33.6'
									height='33.6'
									filterUnits='userSpaceOnUse'
									colorInterpolationFilters='sRGB'
								>
									<feFlood floodOpacity='0' result='BackgroundImageFix' />
									<feColorMatrix
										in='SourceAlpha'
										type='matrix'
										values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
										result='hardAlpha'
									/>
									<feOffset />
									<feGaussianBlur stdDeviation='3.4' />
									<feComposite in2='hardAlpha' operator='out' />
									<feColorMatrix
										type='matrix'
										values='0 0 0 0 0.145573 0 0 0 0 0.8125 0 0 0 0 0.190034 0 0 0 0.3 0'
									/>
									<feBlend
										mode='normal'
										in2='BackgroundImageFix'
										result='effect1_dropShadow_44_2692'
									/>
									<feBlend
										mode='normal'
										in='SourceGraphic'
										in2='effect1_dropShadow_44_2692'
										result='shape'
									/>
								</filter>
							</defs>
						</svg>
						<div className='flex flex-col'>
							<span className=' text-sm font-semibold'>Security Service</span>
							<p>
								{' '}
								<span className='text-[#FF614C]'>Telegram</span> messenger
							</p>
						</div>
					</div>
				</div>

				<div
					className='rounded-[12px] bg-[#353C47] py-[11px] px-3 h-10 cursor-pointer flex items-center justify-between relative sm:w-[350px]'
					onClick={() => setShowLangModal(!showLangModal)}
				>
					<div className='flex items-center gap-2'>
						<img
							src={activeLang?.img}
							alt={activeLang?.title}
							className='w-6 h-6'
						/>
						<span className='font-medium text-white'>{activeLang?.title}</span>
					</div>

					<svg
						className='absolute right-4 top-[18px]'
						xmlns='http://www.w3.org/2000/svg'
						width='9'
						height='7'
						viewBox='0 0 7 4'
						fill='none'
						style={{
							transform: showLangModal ? 'rotate(180deg)' : 'rotate(0deg)',
						}}
					>
						<path
							d='M0.289025 1.4894L2.81392 3.74528C2.90411 3.82603 3.01124 3.89009 3.12917 3.93379C3.2471 3.9775 3.37353 4 3.5012 4C3.62888 4 3.7553 3.9775 3.87323 3.93379C3.99117 3.89009 4.09829 3.82603 4.18848 3.74528L6.71338 1.4894C7.32754 0.940675 6.88885 -7.77959e-07 6.02122 -7.40033e-07L0.971429 -5.193e-07C0.1038 -4.81374e-07 -0.325139 0.940675 0.289025 1.4894Z'
							fill='#FF614C'
						/>
					</svg>
				</div>
			</div>
			{showLangModal && (
				<Overlay onClose={handleCloseModal}>
					<LangModal
						showLangModal={showLangModal}
						setShowLangModal={handleCloseModal}
						setActiveLang={setActiveLang}
						languages={languages}
						activeLang={activeLang}
					/>
				</Overlay>
			)}
			{showSupportModal && (
				<Overlay onClose={handleCloseSupportModal}>
					<SupportModal
						showSupportModal={showSupportModal}
						setShowSupportModal={handleCloseSupportModal}
						supportType={supportType}
					/>
				</Overlay>
			)}
		</>
	);
};

export default FooterTop;
