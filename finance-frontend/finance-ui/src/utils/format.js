export const asCurrency = (num = 0) => {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num)
  } catch {
    return `₹${num}`
  }
}
