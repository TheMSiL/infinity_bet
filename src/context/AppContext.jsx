import { createContext, useState, useEffect } from 'react';
import { crypto_currency, exchangers } from '../data';

const AppContext = createContext();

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
	const [isAsideOpen, setIsAsideOpen] = useState(
		() => window.innerWidth >= 768
	);
	const [isVerificated, setIsVerificated] = useState(false);
	const [isAuth, setIsAuth] = useState(false);

	const [activeCurrency, setActiveCurrency] = useState(crypto_currency[0]);

	const [activeExchange, setActiveExchange] = useState(exchangers[0]);

	// useEffect(() => {
	// 	const handleResize = () => {
	// 		setIsAsideOpen(window.innerWidth >= 768);
	// 	};

	// 	window.addEventListener('resize', handleResize);
	// 	return () => window.removeEventListener('resize', handleResize);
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
				isAsideOpen,
				setIsAsideOpen,
				isVerificated,
				setIsVerificated,
				isAuth,
				setIsAuth,
			}}
		>
			{children}
		</AppContext.Provider>
	);
};

export { AppContext, AppContextProvider };
