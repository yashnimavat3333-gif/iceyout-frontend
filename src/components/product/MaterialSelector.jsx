/**
 * MaterialSelector Component
 * 
 * Displays material selection buttons for jewellery products.
 * Shows material name and price for each option.
 * 
 * @param {Object} props
 * @param {string[]} props.availableMaterials - Array of available materials from product data
 * @param {Array} props.materialPricing - Array of {material, price} objects from product data
 * @param {string|null} props.selectedMaterial - Currently selected material
 * @param {Function} props.onMaterialChange - Callback when material is selected
 * @param {string} props.subCategory - Product subcategory (rings, bracelets, chains)
 */
function MaterialSelector({ 
  availableMaterials, 
  materialPricing, 
  selectedMaterial, 
  onMaterialChange,
  subCategory 
}) {
  // Chains don't have materials - don't render
  if (subCategory === 'chains' || !availableMaterials || availableMaterials.length === 0) {
    return null
  }

  // Helper to get price for a material
  const getMaterialPrice = (material) => {
    const pricing = materialPricing?.find((p) => p.material === material)
    return pricing?.price || 0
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
    <div>
      <label className="block text-sm font-medium text-gray-900 mb-2">
        Material
      </label>
      <div className="flex flex-wrap gap-3">
        {availableMaterials.map((material) => {
          const isSelected = selectedMaterial === material
          const materialPrice = getMaterialPrice(material)
          const priceFormatted = formatPrice(materialPrice)

          return (
            <button
              key={material}
              type="button"
              onClick={() => onMaterialChange(material)}
              className={`px-6 py-2 border transition-colors text-left ${
                isSelected
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900'
              }`}
            >
              <div className="flex flex-col">
                <span className="font-medium">{material}</span>
                <span className="text-xs opacity-75">{priceFormatted}</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MaterialSelector
