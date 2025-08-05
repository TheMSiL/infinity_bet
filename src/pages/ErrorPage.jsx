import { Link, useRouteError } from 'react-router-dom';

const ErrorPage = () => {
	const error = useRouteError();

	const getErrorMessage = () => {
		if (error?.status === 404) {
			return {
				title: 'Page Not Found',
				message: 'Sorry, the page you are looking for does not exist.',
				code: '404',
			};
		}

		if (error?.status === 500) {
			return {
				title: 'Internal Server Error',
				message: 'An error occurred on the server. Please try again later.',
				code: '500',
			};
		}

		return {
			title: 'Something Went Wrong',
			message:
				error?.statusText || error?.message || 'An unknown error occurred',
			code: error?.status || 'ERROR',
		};
	};

	const errorInfo = getErrorMessage();

	return (
		<main
			className={`main_error w-full transition-all duration-300 h-full flex items-center justify-center`}
		>
			<div className='error-container text-center px-4 py-8'>
				<div className='error-code text-8xl md:text-9xl font-bold text-red-500 mb-4 opacity-20'>
					{errorInfo.code}
				</div>

				<h1 className='error-title text-3xl md:text-4xl font-bold text-white mb-4'>
					{errorInfo.title}
				</h1>

				<p className='error-message text-lg text-gray-300 mb-8 max-w-md mx-auto'>
					{errorInfo.message}
				</p>

				<div className='error-actions flex flex-col sm:flex-row gap-4 justify-center items-center'>
					<Link
						to='/'
						className='btn-primary bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors duration-300 font-medium'
					>
						Home
					</Link>

					<button
						onClick={() => window.history.back()}
						className='btn-secondary border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white px-6 py-3 rounded-lg transition-colors duration-300 font-medium'
					>
						Back
					</button>
				</div>
			</div>
		</main>
	);
};

export default ErrorPage;
