const attempts = [
  ['Signed event', 'Verify the Stripe signature before recording the payment.'],
  ['Repeated event', 'Recognize the event and preserve the original report.'],
  ['Customer returns first', 'Check payment status on the server before opening the private report.'],
]

const scan = [
  ['A, B and D respond', 'Save three independent results.'],
  ['B arrives again', 'Find the existing job key and keep the count at three.'],
  ['C times out', 'After retries, return a partial report with three of four results.'],
]

export default function CaseExample({ slug }) {
  const checkout = slug === 'stackroast'
  if (!checkout && slug !== 'salt32') return null
  return (
    <figure className="example">
      <figcaption className="kicker">
        {checkout ? 'Stripe checkout · Three possible events' : 'Example scan · Four providers'}
      </figcaption>
      <dl>
        {(checkout ? attempts : scan).map(([label, body]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
