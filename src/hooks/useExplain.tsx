import { useCallback, useState } from 'react'
import { ExplanationSchema, type Explanation } from '../lib/schema'

export type ExplainState =
	| { status: 'idle' }
	| { status: 'loading' }
	| { status: 'success'; data: Explanation }
	| { status: 'error'; error: string }

function messageForStatus(status: number): string {
	if (status === 400) {
		return 'Please check the entered text: it is empty or too long.'
	}
	if (status === 502 || status === 504) {
		return 'AI service is temporarily unavailable. Please try again later.'
	}
	if (status === 429) {
		return 'Too many requests, please try again in a few minutes.'
	}
	return 'An unexpected error occurred. Please try again later.'
}

export function useExplain() {
	const [state, setState] = useState<ExplainState>({ status: 'idle' })

	const explain = useCallback(async (error: string, code?: string) => {
		setState({ status: 'loading' })

		try {
			const response = await fetch('/api/explain', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ error, code }),
			})

			if (!response.ok) {
				setState({ status: 'error', error: messageForStatus(response.status) })
				return
			}

			const data: unknown = await response.json()
			const parsed = ExplanationSchema.safeParse(data)

			if (!parsed.success) {
				setState({
					status: 'error',
					error: 'Received invalid response from server.',
				})
				return
			}

			setState({ status: 'success', data: parsed.data })
		} catch {
			setState({ status: 'error', error: 'Failed to connect to server.' })
		}
	}, [])

	return { state, explain }
}
