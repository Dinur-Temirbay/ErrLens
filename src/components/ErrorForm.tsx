import { useState } from 'react'
import { EXAMPLE } from '../lib/example'

type ErrorFormProps = {
	onSubmit: (error: string, code?: string) => void
	isLoading: boolean
}

export function ErrorForm({ onSubmit, isLoading }: ErrorFormProps) {
	const [error, setError] = useState('')
	const [code, setCode] = useState('')

	const canSubmit = !isLoading && error.trim() !== ''

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault()
		if (!canSubmit) return
		onSubmit(error.trim(), code.trim() || undefined)
	}

	return (
		<form onSubmit={handleSubmit} className='flex flex-col gap-4'>
			<div className='flex flex-col gap-1'>
				<label htmlFor='error'>Error message:</label>
				<textarea
					id='error'
					name='error'
					required
					maxLength={8000}
					value={error}
					onChange={e => setError(e.target.value)}
					className='min-h-32 w-full rounded border border-gray-300 p-2 font-mono text-sm'
				></textarea>
				<label htmlFor='code'>Code snippet (optional):</label>
				<textarea
					id='code'
					name='code'
					maxLength={8000}
					value={code}
					onChange={e => setCode(e.target.value)}
					className='min-h-32 w-full rounded border border-gray-300 p-2 font-mono text-sm'
				></textarea>
				<p className='text-xs text-gray-500'>{error.length}/8000</p>
			</div>

			<div className='flex gap-3'>
				<button
					type='submit'
					disabled={!canSubmit}
					className='rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
				>
					{isLoading ? 'Loading...' : 'Submit'}
				</button>
				<button
					type='button'
					className='rounded border border-gray-300 px-4 py-2 hover:bg-gray-100 disabled:opacity-50'
					disabled={isLoading}
					onClick={() => {
						setError(EXAMPLE.error)
						setCode(EXAMPLE.code)
					}}
				>
					Try an example
				</button>
			</div>
		</form>
	)
}
