/**
 * VariantSelector Component
 * 
 * Displays variant selection for watch products (Normal, Superclone).
 * Also handles optional watch size selection if enabled.
 * 
 * @param {Object} props
 * @param {boolean} props.enableVariants - Whether variants are enabled for this product
 * @param {Array} props.watchVariantPrices - Array of {variantName, price} objects
 * @param {string|null} props.selectedVariant - Currently selected variant
 * @param {Function} props.onVariantChange - Callback when variant is selected
 * @param {string[]|null} props.watchSizes - Optional watch sizes (36mm, 41mm)
 * @param {string|null} props.selectedSize - Currently selected watch size
 * @param {Function} props.onSizeChange - Callback when watch size is selected
 */
function VariantSelector({
  enableVariants,
  watchVariantPrices,
  selectedVariant,
  onVariantChange,
  watchSizes,
  selectedSize,
  onSizeChange,
}) {
  // Only render for watch products with variants enabled
  if (!enableVariants || !watchVariantPrices || watchVariantPrices.length === 0) {
    return null
  }

  // Format price for display
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="space-y-4">
      {/* Variant Selection (Normal / Superclone) */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Variant <span className="text-red-600">*</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {watchVariantPrices.map((variant) => {
            const isSelected = selectedVariant === variant.variantName
            const priceFormatted = formatPrice(variant.price)

            return (
              <button
                key={variant.variantName}
                type="button"
                onClick={() => onVariantChange(variant.variantName)}
                className={`px-6 py-2 border transition-colors ${
                  isSelected
                    ? 'border-gray-900 bg-gray-900 text-white'
                    : 'border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900'
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-medium">{variant.variantName}</span>
                  <span className="text-xs opacity-75">{priceFormatted}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Optional Watch Size Selection */}
      {watchSizes && watchSizes.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Size
          </label>
          <div className="flex flex-wrap gap-3">
            {watchSizes.map((size) => {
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
      )}
    </div>
  )
}

export default VariantSelector
