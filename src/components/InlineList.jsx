// A real list, shown as one line of items separated by middle dots.
// The dots are drawn in CSS and marked decorative, so screen readers hear
// "list, N items" and the item names only. role="list" keeps Safari/VoiceOver
// announcing it as a list once the bullets are removed.
const InlineList = ({ items, className = '' }) => (
  <ul role="list" className={`inline-list ${className}`.trim()}>
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

export default InlineList
