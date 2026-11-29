import { ErrorForm } from './components/ErrorForm'
import { ExplanationCard } from './components/ExplanationCard'
import { useExplain } from './hooks/useExplain'

function App() {
	const { explain, state } = useExplain()

	return (
		<div className='p-4'>
			<h1>ErrLens</h1>
			<ErrorForm onSubmit={explain} isLoading={state.status === 'loading'} />
			{state.status === 'success' && <ExplanationCard data={state.data} />}
			{state.status === 'error' && (
				<p className='text-red-500' role='alert'>
					Error: {state.error}
				</p>
			)}
			{state.status === 'loading' && <p aria-live='polite'>Loading...</p>}
		</div>
	)
}

export default App
