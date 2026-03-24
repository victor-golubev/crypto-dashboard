import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CoinDetailsPage } from './pages/CoinDetailsPage/ui/CoinDetailsPage'
import { CoinsPage } from './pages/CoinsPage/ui/CoinsPage'
import { HomePage } from './pages/HomePage/ui/HomePage'
import { MainLayout } from './shared/ui/MainLayout'

export default function App() {
	return (
		<BrowserRouter>
			<MainLayout>
				<Routes>
					<Route
						path="/"
						element={<HomePage />}
					></Route>

					<Route
						path="/coins"
						element={<CoinsPage />}
					></Route>

					<Route
						path="/coins/:id"
						element={<CoinDetailsPage />}
					></Route>

					<Route
						path="*"
						element={
							<>
								<h1>Page not found</h1>
							</>
						}
					/>
				</Routes>
			</MainLayout>
		</BrowserRouter>
	)
}
