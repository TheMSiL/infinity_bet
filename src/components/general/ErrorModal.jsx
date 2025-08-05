const ErrorModal = ({ errorMessage }) => {
	return (
		<div className='relative bg-[#3A4351] promoModal overflow-auto rounded-xl 480:w-[430px] w-[95%] lang_modal'>
			<div className='px-5 480:pb-7 py-10 text-center'>
				<h4 className='text-lg font-bold text-red-500 mb-3'>Error!</h4>
				<p className='text-medium mb-4'>Try to reload app</p>
				<p>{errorMessage}</p>
			</div>
		</div>
	);
};

export default ErrorModal;
