/**
 * SizeSelector Component
 * 
 * Displays size selection buttons for jewellery products (rings, bracelets).
 * 
 * @param {Object} props
 * @param {string[]} props.availableSizes - Array of available sizes from product data
 * @param {string|null} props.selectedSize - Currently selected size
 * @param {Function} props.onSizeChange - Callback when size is selected
 * @param {string} props.subCategory - Product subcategory (rings, bracelets, chains)
 */
function SizeSelector({ availableSizes, selectedSize, onSizeChange, subCategory }) {
  // Chains don't have sizes - don't render
  if (subCategory === 'chains' || !availableSizes || availableSizes.length === 0) {
    return null
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-900 mb-2">
        Size {subCategory === 'rings' && '(US)'}
        {subCategory === 'bracelets' && '(inch)'}
      </label>
      <div className="flex flex-wrap gap-3">
        {availableSizes.map((size) => {
          const isSelected = selectedSize === size
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSizeChange(size)}
              className={`px-6 py-2 border transition-colors ${
                isSelected
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              {size}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default SizeSelector
