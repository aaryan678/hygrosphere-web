import { useCountUp, useInView } from '../hooks/useCountUp'

function CountUpMetric({ value, suffix = '', prefix = '', duration = 2000 }) {
  const [ref, isInView] = useInView()
  
  // Parse the numeric value from strings like "200M+", "10K+", "₹8K+"
  const parseValue = (val) => {
    if (typeof val === 'number') return { num: val, suffix: '' }
    
    const str = String(val)
    // Handle special cases
    if (str.toLowerCase() === 'zero') return { num: 0, suffix: '', isZero: true }
    
    // Extract prefix (like ₹), numbers, and suffix (like M+, K+)
    const match = str.match(/^([₹$€]?)(\d+(?:\.\d+)?)\s*([A-Za-z%+]*)$/)
    if (match) {
      const [, currencyPrefix, numStr, unitSuffix] = match
      let multiplier = 1
      let displaySuffix = unitSuffix
      
      // Keep the suffix as is for display
      return { 
        num: parseFloat(numStr), 
        prefix: currencyPrefix,
        suffix: displaySuffix 
      }
    }
    
    return { num: 0, suffix: str }
  }
  
  const parsed = parseValue(value)
  const count = useCountUp(parsed.num, duration, isInView)
  
  // Handle "Zero" case
  if (parsed.isZero) {
    return <span ref={ref}>{isInView ? 'Zero' : '0'}</span>
  }
  
  return (
    <span ref={ref}>
      {prefix || parsed.prefix}{count}{suffix || parsed.suffix}
    </span>
  )
}

export default CountUpMetric

