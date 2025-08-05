import { createBrowserRouter } from 'react-router-dom';
import Authorize from './components/general/Authorize';
import Layout from './Layout';
import AboutUsPage from './pages/AboutUsPage';
import DisputeResolutionPolicy from './pages/DisputeResolutionPolicy';
import ErrorPage from './pages/ErrorPage';
import GameDetailPage from './pages/GameDetailPage';
import GamesPage from './pages/GamesPage';
import HomePage from './pages/HomePage';
import License from './pages/License';
import LicensesSecurityPage from './pages/LicensesSecurityPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ProfilePage from './pages/ProfilePage';
import ResponsibleGamingPolicy from './pages/ResponsibleGamingPolicy';
import SelfRestraintPolicy from './pages/SelfRestraintPolicy';
import SponsorShipsPage from './pages/SponsorShipsPage';
import TermsAndConditions from './pages/TermsAndConditions';
import VipPage from './pages/VipPage';

export const router = createBrowserRouter(
	[
		{
			path: '/',
			element: <Layout />,
			errorElement: <ErrorPage />,
			children: [
				{
					element: <HomePage />,
					index: true,
				},
				{
					element: <Authorize />,
					path: '/authorize',
				},
				{
					element: <ProfilePage />,
					path: '/profile',
				},
				{
					element: <VipPage />,
					path: '/VIP',
				},
				{
					element: <ProfilePage />,
					path: '/profile/:section',
				},
				{
					element: <AboutUsPage />,
					path: '/about_us',
				},
				{
					element: <SponsorShipsPage />,
					path: '/sponsorships',
				},
				{
					element: <LicensesSecurityPage />,
					path: '/licenses_security',
				},
				{
					element: <GamesPage />,
					path: '/games',
				},
				{
					element: <GameDetailPage />,
					path: '/games/:gameTitle',
				},
				{
					element: <DisputeResolutionPolicy />,
					path: '/dispute-resolution-policy',
				},
				{
					element: <License />,
					path: '/license',
				},
				{
					element: <PrivacyPolicy />,
					path: '/privacy_policy',
				},
				{
					element: <TermsAndConditions />,
					path: '/terms-and-conditions',
				},
				{
					element: <ResponsibleGamingPolicy />,
					path: '/responsible-gaming-policy',
				},
				{
					element: <SelfRestraintPolicy />,
					path: '/self-restraint-policy',
				},
				{
					element: <ErrorPage />,
					path: '*',
				},
			],
		},
	],
	{
		future: {
			v7_relativeSplatPath: true, // Enable relative splat path behavior
			v7_startTransition: true, // Enable React.startTransition for better transitions
		},
	}
);

export default router;
