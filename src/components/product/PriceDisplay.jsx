/**
 * PriceDisplay Component
 * 
 * Displays the current product price, updating dynamically based on selections.
 * 
 * @param {Object} props
 * @param {number} props.price - Current price value (numeric)
 * @param {string} props.basePriceFormatted - Base price formatted string (fallback)
 */
function PriceDisplay({ price, basePriceFormatted }) {
  // Format the numeric price
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price)

  // Use calculated price if valid, otherwise fallback to base price
  const displayPrice = price > 0 ? formattedPrice : basePriceFormatted

  return (
    <p className="text-3xl font-serif text-gray-900">
      {displayPrice}
    </p>
  )
}

export default PriceDisplay
