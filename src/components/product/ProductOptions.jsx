import { useEffect, useMemo } from 'react'
import SizeSelector from './SizeSelector'
import MaterialSelector from './MaterialSelector'
import VariantSelector from './VariantSelector'
import PriceDisplay from './PriceDisplay'

/**
 * ProductOptions Component (Orchestrator)
 * 
 * Manages all product selection options and pricing logic.
 * Handles both jewellery and watch products with their specific requirements.
 * 
 * @param {Object} props
 * @param {Object} props.product - Normalized product object from Sanity
 * @param {Object} props.selections - Current selection state {size, material, variant, watchSize}
 * @param {Function} props.onSelectionChange - Callback when any selection changes
 * @param {Function} props.onPriceChange - Callback when calculated price changes
 */
function ProductOptions({ product, selections, onSelectionChange, onPriceChange }) {
  if (!product) {
    return <div className="text-red-600">Error: Product data is missing</div>
  }

  const { category, subCategory } = product

  // Calculate current price based on selections using useMemo for consistency
  const currentPrice = useMemo(() => {
    if (category === 'jewellery') {
      // Jewellery: price comes from selected material
      if (selections.material && product.materialPricing) {
        const materialPricing = product.materialPricing.find(
          (p) => p.material === selections.material
        )
        if (materialPricing) {
          return materialPricing.price
        }
      }
      // Fallback to base price if no material selected or no pricing found
      return product.priceValue || 0
    } else if (category === 'watch') {
      // Watch: price comes from selected variant
      if (selections.variant && product.watchVariantPrices) {
        const variantPricing = product.watchVariantPrices.find(
          (v) => v.variantName === selections.variant
        )
        if (variantPricing) {
          return variantPricing.price
        }
      }
      // Fallback to base price if no variant selected or no pricing found
      return product.priceValue || 0
    }
    // Unknown category - use base price
    return product.priceValue || 0
  }, [category, selections.material, selections.variant, product.materialPricing, product.watchVariantPrices, product.priceValue])

  // Update parent when price changes
  useEffect(() => {
    onPriceChange(currentPrice)
  }, [currentPrice, onPriceChange])

  // Handle size selection (for jewellery)
  const handleSizeChange = (size) => {
    onSelectionChange({ ...selections, size })
  }

  // Handle material selection (for jewellery)
  const handleMaterialChange = (material) => {
    onSelectionChange({ ...selections, material })
  }

  // Handle variant selection (for watches)
  const handleVariantChange = (variant) => {
    onSelectionChange({ ...selections, variant })
  }

  // Handle watch size selection (for watches)
  const handleWatchSizeChange = (watchSize) => {
    onSelectionChange({ ...selections, watchSize })
  }

  // Handle personalized box text change
  const handlePersonalizedBoxChange = (text) => {
    onSelectionChange({ ...selections, personalizedBox: text })
  }

  // Determine if product requires selections
  const requiresSelections = () => {
    if (category === 'jewellery') {
      // Rings and bracelets require size + material
      if (subCategory === 'rings' || subCategory === 'bracelets') {
        return !selections.size || !selections.material
      }
      // Chains require nothing
      return false
    } else if (category === 'watch') {
      // Watches require variant (size is optional)
      return !selections.variant
    }
    return false
  }

  const isValid = !requiresSelections()

  return (
    <div className="space-y-6">
      {/* Price Display */}
      <PriceDisplay price={currentPrice} basePriceFormatted={product.priceFormatted} />

      {/* Jewellery Options */}
      {category === 'jewellery' && (
        <div className="space-y-4">
          <SizeSelector
            availableSizes={product.availableSizes}
            selectedSize={selections.size}
            onSizeChange={handleSizeChange}
            subCategory={subCategory}
          />
          <MaterialSelector
            availableMaterials={product.availableMaterials}
            materialPricing={product.materialPricing}
            selectedMaterial={selections.material}
            onMaterialChange={handleMaterialChange}
            subCategory={subCategory}
          />
        </div>
      )}

      {/* Watch Options */}
      {category === 'watch' && (
        <VariantSelector
          enableVariants={product.enableVariants}
          watchVariantPrices={product.watchVariantPrices}
          selectedVariant={selections.variant}
          onVariantChange={handleVariantChange}
          watchSizes={product.watchSizes}
          selectedSize={selections.watchSize}
          onSizeChange={handleWatchSizeChange}
        />
      )}

      {/* Personalized Box Input */}
      {product.enablePersonalizedBox && (
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Personalized Box Text <span className="text-gray-500 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={selections.personalizedBox || ''}
            onChange={(e) => handlePersonalizedBoxChange(e.target.value)}
            placeholder="Enter text for personalized box"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
        </div>
      )}

      {/* Show message if no options are available */}
      {category !== 'jewellery' && category !== 'watch' && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-sm text-yellow-800">
            Unknown category: "{category}". Expected "jewellery" or "watch".
          </p>
        </div>
      )}

      {/* Show message if category is correct but no options */}
      {category === 'jewellery' && 
       (!product.availableSizes || product.availableSizes.length === 0) && 
       (!product.availableMaterials || product.availableMaterials.length === 0) && 
       subCategory !== 'chains' && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-sm text-yellow-800">
            No sizes or materials available for this jewellery product.
          </p>
        </div>
      )}

      {category === 'watch' && 
       (!product.watchVariantPrices || product.watchVariantPrices.length === 0) && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-sm text-yellow-800">
            No variants available for this watch product.
          </p>
        </div>
      )}

      {/* Validation Message */}
      {!isValid && (
        <p className="text-sm text-gray-600">
          Please select all required options to continue.
        </p>
      )}
    </div>
  )
}

export default ProductOptions
