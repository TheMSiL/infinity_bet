import axios from 'axios';
import { createContext, useEffect, useState } from 'react';
import { crypto_currency, exchangers } from '../data';

const AppContext = createContext();

axios.defaults.withCredentials = true;

const AppContextProvider = ({ children }) => {
	const [isLoaded, setIsLoaded] = useState(false);
	const [currentCurrency, setCurrentCurrency] = useState(null);
	const [depositStep, setDepositStep] = useState('1');
	const [withdrawalStep, setWithdrawalStep] = useState('1');
	const [withdrawalData, setWithdrawalData] = useState({});
	const [depositData, setDepositData] = useState({});
	const [errorMessage, setErrorMessage] = useState('');
	const [userId, setUserId] = useState(null);
	const [hasError, setHasError] = useState(false);
	const [hasBan, setHasBan] = useState(false);
	const [token, setToken] = useState(null);
	const [balance, setBalance] = useState(0.0);
	const [slotsStatus, setSlotsStatus] = useState(1);
	const [withdrawStatus, setWithdrawStatus] = useState(1);
	const [messages, setMessages] = useState([]);
	const [hasNewMessages, setHasNewMessages] = useState(false);

	const [activeCurrency, setActiveCurrency] = useState(crypto_currency[0]);

	const [activeExchange, setActiveExchange] = useState(exchangers[0]);

	useEffect(() => {
		let extractedToken = null;

		const TelegramWebApp = window.Telegram?.WebApp || null;

		if (!TelegramWebApp) {
			setErrorMessage('Telegram WebApp не доступен.');
			setHasError(true);
			setIsLoaded(false);
			return;
		}

		const userData = TelegramWebApp?.initDataUnsafe?.user;

		if (!userData?.id) {
			setErrorMessage('Не удалось получить данные пользователя.');
			setHasError(true);
			setIsLoaded(false);
			return;
		}

		setUserId(userData.id);

		// Функция получения данных
		const fetchData = () => {
			const userPayload = {
				user_id: userData.id,
				first_name: userData.first_name || 'Unknown',
				username: userData.username || 'NoUsername',
			};

			// Запрос 1 - GetUser
			axios
				.post('https://housestrixool.site/GetUser', userPayload, {
					headers: {
						'Access-Control-Allow-Origin': '*',
						'Content-Type': 'application/json',
					},
				})
				.then(res => {
					// Запрос 2 - Authentication
					return axios.post(
						'https://housestrixool.site/Authentication',
						{ user_id: userData.id },
						{
							headers: {
								'Access-Control-Allow-Origin': '*',
								'Content-Type': 'application/json',
							},
						}
					);
				})
				.then(responseAuth => {
					// Извлечение токена из заголовков ответа
					extractedToken = responseAuth.headers['authorization']?.split(' ')[1];

					if (!extractedToken) {
						throw new Error('Токен отсутствует в заголовках ответа сервера');
					}

					// Сохраняем токен в состояние
					setToken(extractedToken);

					// Запрос 3 - UserInfo
					return axios.post(
						'https://housestrixool.site/UserInfo',
						{},
						{
							headers: {
								Authorization: `Bearer ${extractedToken}`,
								'Access-Control-Allow-Origin': '*',
								'Content-Type': 'application/json',
							},
						}
					);
				})
				.then(responseUserInfo => {
					setBalance(responseUserInfo.data.data.balance);
					setHasBan(responseUserInfo.data.data.ban_status);
					setCurrentCurrency(responseUserInfo.data.data.currency[0]);
					setSlotsStatus(responseUserInfo.data.data.slots_status);
					setWithdrawStatus(responseUserInfo.data.data.withdraw_status);

					// Запрос 4 - getMessage
					return axios.post(
						'https://housestrixool.site/getMessage',
						{ type: 'all' },
						{
							headers: {
								Authorization: `Bearer ${extractedToken}`,
								'Access-Control-Allow-Origin': '*',
								'Content-Type': 'application/json',
							},
						}
					);
				})
				.then(res => {
					const messagesData = res.data.data;
					setMessages(messagesData);

					// Проверяем статус каждого сообщения
					const hasNew = messagesData.some(message => message.status === 'NEW');
					setHasNewMessages(hasNew);
				})
				.then(() => {
					setTimeout(() => {
						setIsLoaded(true);
					}, 2000);
					setHasError(false);
				})
				.catch(error => {
					// Обработка ошибок
					if (error.response) {
						console.error('Ошибка от сервера:', error.response.data);
						setErrorMessage(
							`Ошибка от сервера: ${error.response.status} - ${JSON.stringify(
								error.response.data
							)}`
						);
					} else if (error.request) {
						console.error('Нет ответа от сервера:', error.request);
						setErrorMessage(
							'Нет ответа от сервера. Пожалуйста, проверьте соединение.'
						);
					} else {
						console.error('Ошибка настройки запроса:', error.message);
						setErrorMessage('Ошибка при настройке запроса: ' + error.message);
					}
					setHasError(true);
					setIsLoaded(false);
				});
		};

		// Функция для получения и обновления данных пользователя
		const fetchUserInfo = token => {
			axios
				.post(
					'https://housestrixool.site/UserInfo',
					{},
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				)
				.then(responseUserInfo => {
					setBalance(responseUserInfo.data.data.balance);
					setHasBan(responseUserInfo.data.data.ban_status);
					setCurrentCurrency(responseUserInfo.data.data.currency[0]);
					setSlotsStatus(responseUserInfo.data.data.slots_status);
					setWithdrawStatus(responseUserInfo.data.data.withdraw_status);

					// Запрос для получения новых сообщений
					return axios.post(
						'https://housestrixool.site/getMessage',
						{ type: 'new' },
						{
							headers: {
								Authorization: `Bearer ${token}`,
							},
						}
					);
				})
				.then(res => {
					const newMessages = res.data.data;

					// Если новые сообщения есть, добавляем их в начало списка
					if (newMessages.length > 0) {
						setMessages(prevMessages => {
							const existingIds = prevMessages.map(message => message.id);
							const filteredMessages = newMessages.filter(
								message => !existingIds.includes(message.id)
							);

							// Добавляем новые сообщения в начало массива
							return [...filteredMessages, ...prevMessages];
						});

						// Устанавливаем, что есть новые сообщения
						setHasNewMessages(true);
					} else {
						setHasNewMessages(false);
					}
				})
				.catch(error => {
					console.error('Ошибка при запросе UserInfo:', error);
				});
		};

		fetchData();

		// Интервал для регулярного обновления данных
		const intervalId = setInterval(() => {
			if (extractedToken) {
				fetchUserInfo(extractedToken);
			}
		}, 10000); // Каждые 10 секунд

		// Очистка интервала при размонтировании компонента
		return () => {
			clearInterval(intervalId);
		};
	}, []);

	// useEffect(() => {
	// 	let extractedToken = null;

	// 	// Функция получения данных
	// 	const fetchData = () => {
	// 		const userPayload = {
	// 			user_id: 461600694,
	// 			first_name: 'Unknown',
	// 			username: 'NoUsername',
	// 		};

	// 		// Запрос 1 - GetUser
	// 		axios
	// 			.post('https://housestrixool.site/GetUser', userPayload, {
	// 				headers: {
	// 					'Access-Control-Allow-Origin': '*',
	// 					'Content-Type': 'application/json',
	// 				},
	// 			})
	// 			.then(res => {
	// 				// Запрос 2 - Authentication
	// 				return axios.post(
	// 					'https://housestrixool.site/Authentication',
	// 					{ user_id: 461600694 },
	// 					{
	// 						headers: {
	// 							'Access-Control-Allow-Origin': '*',
	// 							'Content-Type': 'application/json',
	// 						},
	// 					}
	// 				);
	// 			})
	// 			.then(responseAuth => {
	// 				// Извлечение токена из заголовков ответа
	// 				extractedToken = responseAuth.headers['authorization']?.split(' ')[1];

	// 				if (!extractedToken) {
	// 					throw new Error('Токен отсутствует в заголовках ответа сервера');
	// 				}

	// 				// Сохраняем токен в состояние
	// 				setToken(extractedToken);

	// 				// Запрос 3 - UserInfo
	// 				return axios.post(
	// 					'https://housestrixool.site/UserInfo',
	// 					{},
	// 					{
	// 						headers: {
	// 							Authorization: `Bearer ${extractedToken}`,
	// 							'Access-Control-Allow-Origin': '*',
	// 							'Content-Type': 'application/json',
	// 						},
	// 					}
	// 				);
	// 			})
	// 			.then(responseUserInfo => {
	// 				setBalance(responseUserInfo.data.data.balance);
	// 				setHasBan(responseUserInfo.data.data.ban_status);
	// 				setCurrentCurrency(responseUserInfo.data.data.currency[0]);
	// 				setSlotsStatus(responseUserInfo.data.data.slots_status);
	// 				setWithdrawStatus(responseUserInfo.data.data.withdraw_status);

	// 				// Запрос 4 - getMessage
	// 				return axios.post(
	// 					'https://housestrixool.site/getMessage',
	// 					{ type: 'all' },
	// 					{
	// 						headers: {
	// 							Authorization: `Bearer ${extractedToken}`,
	// 							'Access-Control-Allow-Origin': '*',
	// 							'Content-Type': 'application/json',
	// 						},
	// 					}
	// 				);
	// 			})
	// 			.then(res => {
	// 				const messagesData = res.data.data;
	// 				setMessages(messagesData);

	// 				// Проверяем статус каждого сообщения
	// 				const hasNew = messagesData.some(message => message.status === 'NEW');
	// 				setHasNewMessages(hasNew);
	// 			})
	// 			.then(() => {
	// 				setTimeout(() => {
	// 					setIsLoaded(true);
	// 				}, 2000);
	// 				setHasError(false);
	// 			})
	// 			.catch(error => {
	// 				// Обработка ошибок
	// 				if (error.response) {
	// 					console.error('Ошибка от сервера:', error.response.data);
	// 					setErrorMessage(
	// 						`Ошибка от сервера: ${error.response.status} - ${JSON.stringify(
	// 							error.response.data
	// 						)}`
	// 					);
	// 				} else if (error.request) {
	// 					console.error('Нет ответа от сервера:', error.request);
	// 					setErrorMessage(
	// 						'Нет ответа от сервера. Пожалуйста, проверьте соединение.'
	// 					);
	// 				} else {
	// 					console.error('Ошибка настройки запроса:', error.message);
	// 					setErrorMessage('Ошибка при настройке запроса: ' + error.message);
	// 				}
	// 				setHasError(true);
	// 				setIsLoaded(false);
	// 			});
	// 	};

	// 	// Функция для получения и обновления данных пользователя
	// 	const fetchUserInfo = token => {
	// 		axios
	// 			.post(
	// 				'https://housestrixool.site/UserInfo',
	// 				{},
	// 				{
	// 					headers: {
	// 						Authorization: `Bearer ${token}`,
	// 					},
	// 				}
	// 			)
	// 			.then(responseUserInfo => {
	// 				setBalance(responseUserInfo.data.data.balance);
	// 				setHasBan(responseUserInfo.data.data.ban_status);
	// 				setCurrentCurrency(responseUserInfo.data.data.currency[0]);
	// 				setSlotsStatus(responseUserInfo.data.data.slots_status);
	// 				setWithdrawStatus(responseUserInfo.data.data.withdraw_status);

	// 				// Запрос для получения новых сообщений
	// 				return axios.post(
	// 					'https://housestrixool.site/getMessage',
	// 					{ type: 'new' },
	// 					{
	// 						headers: {
	// 							Authorization: `Bearer ${token}`,
	// 						},
	// 					}
	// 				);
	// 			})
	// 			.then(res => {
	// 				const newMessages = res.data.data;

	// 				// Если новые сообщения есть, добавляем их в начало списка
	// 				if (newMessages.length > 0) {
	// 					setMessages(prevMessages => {
	// 						const existingIds = prevMessages.map(message => message.id);
	// 						const filteredMessages = newMessages.filter(
	// 							message => !existingIds.includes(message.id)
	// 						);

	// 						// Добавляем новые сообщения в начало массива
	// 						return [...filteredMessages, ...prevMessages];
	// 					});

	// 					// Устанавливаем, что есть новые сообщения
	// 					setHasNewMessages(true);
	// 				} else {
	// 					setHasNewMessages(false);
	// 				}
	// 			})
	// 			.catch(error => {
	// 				console.error('Ошибка при запросе UserInfo:', error);
	// 			});
	// 	};

	// 	fetchData();

	// 	// Интервал для регулярного обновления данных
	// 	const intervalId = setInterval(() => {
	// 		if (extractedToken) {
	// 			fetchUserInfo(extractedToken);
	// 		}
	// 	}, 10000); // Каждые 10 секунд

	// 	// Очистка интервала при размонтировании компонента
	// 	return () => {
	// 		clearInterval(intervalId);
	// 	};
	// }, []);

	return (
		<AppContext.Provider
			value={{
				isLoaded,
				slotsStatus,
				withdrawStatus,
				token,
				balance,
				setBalance,
				errorMessage,
				hasBan,
				hasError,
				setIsLoaded,
				currentCurrency,
				setCurrentCurrency,
				depositStep,
				setDepositStep,
				depositData,
				setDepositData,
				withdrawalStep,
				setWithdrawalStep,
				withdrawalData,
				setWithdrawalData,
				activeCurrency,
				setActiveCurrency,
				activeExchange,
				setActiveExchange,
				userId,
				setUserId,
				messages,
				setMessages,
				hasNewMessages,
				setHasNewMessages,
			}}
		>
			{children}
		</AppContext.Provider>
	);
};

export { AppContext, AppContextProvider };
