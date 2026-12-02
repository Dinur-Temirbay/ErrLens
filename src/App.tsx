import { ErrorForm } from './components/ErrorForm'
import { ExplanationCard } from './components/ExplanationCard'
import { useExplain } from './hooks/useExplain'

function App() {
	const { explain, state } = useExplain()

	return (
		<div className='mx-auto max-w-3xl px-4 py-8'>
			<h1 className='mb-6 text-3xl font-bold'>ErrLens</h1>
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
