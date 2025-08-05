import BonusContent from './BonusContent';
import CurrencyContent from './CurrencyContent';
import PromoContent from './PromoContent';
import FreeContent from './FreeContent';
import HistoryBonusContent from './HistoryBonusContent';
import HistoryPayContent from './HistoryPayContent';
import InviteContent from './InviteContent';

const ContentForItem = ({
	item,
	handleBack,
	currencies,
	currentCurrency,
	handleCurrencyChange,
	setShowMenuModal,
	depositStep,
	withdrawalStep,
}) => {
	return (
		<>
			<div className='flex items-center bg-[#3A4351] py-5 w-full 480:w-[390px] sticky top-0 gap-3'>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='32'
					height='32'
					viewBox='0 0 32 32'
					fill='none'
					className='cursor-pointer'
					onClick={handleBack}
				>
					<rect width='32' height='32' rx='12' fill='#2A313B' />
					<path
						d='M20 15.25C20.4142 15.25 20.75 15.5858 20.75 16C20.75 16.4142 20.4142 16.75 20 16.75L20 15.25ZM11.4697 16.5303C11.1768 16.2374 11.1768 15.7626 11.4697 15.4697L16.2426 10.6967C16.5355 10.4038 17.0104 10.4038 17.3033 10.6967C17.5962 10.9896 17.5962 11.4645 17.3033 11.7574L13.0607 16L17.3033 20.2426C17.5962 20.5355 17.5962 21.0104 17.3033 21.3033C17.0104 21.5962 16.5355 21.5962 16.2426 21.3033L11.4697 16.5303ZM20 16.75L12 16.75L12 15.25L20 15.25L20 16.75Z'
						fill='white'
					/>
				</svg>
				<span>Назад</span>
			</div>
			{item?.title === 'Отображаемая валюта' && (
				<CurrencyContent
					currencies={currencies}
					currentCurrency={currentCurrency}
					handleCurrencyChange={handleCurrencyChange}
					depositStep={depositStep}
					withdrawalStep={withdrawalStep}
				/>
			)}
			{item?.title === 'Ваши бонусы' && <BonusContent />}
			{item?.title === 'Введите промокод' && (
				<PromoContent setShowMenuModal={setShowMenuModal} />
			)}
			{item?.title === 'Фриспины' && <FreeContent />}
			{item?.title === 'Пригласить друга' && <InviteContent />}
			{item?.title === 'История бонусов' && <HistoryBonusContent />}
			{item?.title === 'История пополнений и вывода' && <HistoryPayContent />}
		</>
	);
};

export default ContentForItem;
