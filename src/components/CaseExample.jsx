import Pipeline from './Pipeline'

const attempts = [
  ['Signed event', 'Verify the Stripe signature before recording the payment.'],
  ['Repeated event', 'Recognize the event and preserve the original report.'],
  ['Customer returns first', 'Check payment status on the server before opening the private report.'],
]

export default function CaseExample({ slug }) {
  if (slug === 'salt32') return <Pipeline standalone />
  if (slug !== 'stackroast') return null
  return (
    <figure className="example">
      <figcaption className="kicker">Stripe checkout · Three possible events</figcaption>
      <dl>
        {attempts.map(([label, body]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
