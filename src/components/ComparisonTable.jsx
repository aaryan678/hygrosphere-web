import './ComparisonTable.css'

function ComparisonTable() {
  const data = [
    {
      feature: 'Upfront Cost',
      hygrosphere: '₹400',
      chlorine: '₹1000',
      boiling: '₹500',
      filters: '₹6000',
      highlight: 'hygrosphere'
    },
    {
      feature: 'Recurring Cost per annum',
      hygrosphere: '☑ Near zero',
      chlorine: '❌ ₹4000',
      boiling: '❌ ₹8000',
      filters: '❌ ₹2500',
      highlight: 'hygrosphere'
    },
    {
      feature: 'Energy Required',
      hygrosphere: '☑ None',
      chlorine: '☑ None',
      boiling: '❌ High (fuel)',
      filters: '☑ None/Low',
      highlight: 'hygrosphere'
    },
    {
      feature: 'Time to Safe Water',
      hygrosphere: '2–4 hours',
      chlorine: '30-60 min',
      boiling: '20–40 min',
      filters: '☑ Instant',
      highlight: 'filters'
    },
    {
      feature: 'Microplastic Removal',
      hygrosphere: '☑ Yes (>90%)',
      chlorine: '❌ No',
      boiling: '❌ No',
      filters: 'Some',
      highlight: 'hygrosphere'
    },
    {
      feature: 'Supply Chain Dep.',
      hygrosphere: '☑ Minimal',
      chlorine: '❌ High',
      boiling: '❌ Fuel supply',
      filters: '❌ Cartridges',
      highlight: 'hygrosphere'
    },
    {
      feature: 'Off-Grid Suitable',
      hygrosphere: '☑ Excellent',
      chlorine: 'Good',
      boiling: 'Limited',
      filters: 'Variable',
      highlight: 'hygrosphere'
    }
  ]

  return (
    <div className="comparison-table-wrapper">
      <div className="comparison-table">
        <div className="table-header">
          <div className="table-cell header-cell">Feature</div>
          <div className="table-cell header-cell highlight-col">HygroSphere</div>
          <div className="table-cell header-cell">Chlorine Tablets</div>
          <div className="table-cell header-cell">Boiling</div>
          <div className="table-cell header-cell">Basic Filters</div>
        </div>
        
        {data.map((row, index) => (
          <div key={index} className="table-row">
            <div className="table-cell feature-cell">{row.feature}</div>
            <div className={`table-cell ${row.highlight === 'hygrosphere' ? 'highlight-col' : ''}`}>
              {row.hygrosphere}
            </div>
            <div className={`table-cell ${row.highlight === 'chlorine' ? 'highlight-col' : ''}`}>
              {row.chlorine}
            </div>
            <div className={`table-cell ${row.highlight === 'boiling' ? 'highlight-col' : ''}`}>
              {row.boiling}
            </div>
            <div className={`table-cell ${row.highlight === 'filters' ? 'highlight-col' : ''}`}>
              {row.filters}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComparisonTable

