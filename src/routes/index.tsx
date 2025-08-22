import { lazy } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import SuspenseWrapper from '@/components/layouts/SuspenseWrapper';
import ErrorBoundary from '@/components/layouts/ErrorBoundary';

const OneDayChat = lazy(() => import('@/pages/ChatManagement/OneDayChat'));

const CustomRoutes = () => {
	return (
		<BrowserRouter>
			<ErrorBoundary>
				<Routes>
					<Route
						index={true}
						element={
							<SuspenseWrapper>
								<OneDayChat />
							</SuspenseWrapper>
						}
					/>
				</Routes>
			</ErrorBoundary>
		</BrowserRouter>
	);
};

export default CustomRoutes;
