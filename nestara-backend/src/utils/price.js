exports.calculatePriceBreakdown = ({ pricePerNight, nights, discountAmount = 0 }) => {
  const subtotal = pricePerNight * nights
  const afterDiscount = subtotal - discountAmount
  const serviceFee = Math.round(afterDiscount * 0.06)
  const taxAmount = Math.round((afterDiscount + serviceFee) * 0.11)
  const totalAmount = afterDiscount + serviceFee + taxAmount
  return { subtotal, discountAmount, serviceFee, taxAmount, totalAmount }
}

exports.calculatePromoDiscount = (promo, subtotal) => {
  if (!promo) return 0
  if (promo.type === 'percentage') {
    const discount = Math.round(subtotal * promo.discountValue / 100)
    return promo.maxDiscountAmount ? Math.min(discount, promo.maxDiscountAmount) : discount
  }
  if (promo.type === 'fixed_amount') return Math.min(promo.discountValue, subtotal)
  return 0
}

exports.calculatePointsEarned = (totalAmount) => Math.floor(totalAmount / 10000)
exports.updateMembershipLevel = (totalPointsLifetime) => {
  if (totalPointsLifetime >= 5000) return 'elite'
  if (totalPointsLifetime >= 1000) return 'traveler'
  return 'explorer'
}
