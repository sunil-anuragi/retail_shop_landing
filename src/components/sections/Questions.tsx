import { faq } from '@/data/faq';

export function Questions() {
  return (
    <section id="questions" className="band">
      <h2>Questions shop owners ask</h2>
      <div className="faq">
        {faq.map(({ question, answer }, i) => (
          <details key={question} open={i === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
