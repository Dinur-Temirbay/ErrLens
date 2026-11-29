import type { Explanation } from '../lib/schema'

interface ExplanationCardProps {
	data: Explanation
}

function isSafeUrl(url: string): boolean {
	try {
		return new URL(url).protocol === 'https:'
	} catch {
		return false
	}
}

export function ExplanationCard({ data }: ExplanationCardProps) {
	return (
		<article>
			<h2>{data.summary}</h2>
			<p>
				<strong>Severity:</strong> {data.severity}
			</p>
			<p>
				<strong>Cause:</strong> {data.cause}
			</p>
			<p>
				<strong>Fix:</strong> {data.fix}
			</p>
			{data.codeFix && (
				<section>
					<h3>Code fix:</h3>
					<pre className='overflow-x-auto rounded bg-gray-100 p-3 text-sm'>
						<code>{data.codeFix}</code>
					</pre>
				</section>
			)}
			{data.docs.length > 0 && (
				<section>
					<h3>Docs:</h3>
					<ul>
						{data.docs.map((doc, index) => (
							<li key={`${doc.url}-${index}`}>
								{isSafeUrl(doc.url) ? (
									<a href={doc.url} target='_blank' rel='noopener noreferrer'>
										{doc.title}
									</a>
								) : (
									<span>{doc.title}</span>
								)}
							</li>
						))}
					</ul>
				</section>
			)}
		</article>
	)
}
