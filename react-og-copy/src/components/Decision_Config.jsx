import { getDecisionConfig } from "../data/exportData"

export default function Decision_Config({ selectedFormIdUnique }) {
  const decisionConfigs = getDecisionConfig(selectedFormIdUnique)
  const iterations = [1, 2, 3]
  const displayValue = (value) => (value === "" || value == null ? "N/A" : value)

  return (
    <div className='dec-config-box'>
      {decisionConfigs.length === 0 && (
        <p>No decision configuration available for this form.</p>
      )}
      {decisionConfigs.map((decisionConfig) => (
        <div key={decisionConfig["Process Step ID"]}>
          <section className='process-step__details'>
            <div>
              <span className='dec-config-metric-label'>Process Step</span>
              <span>{displayValue(decisionConfig["Process Step ID"])}</span>
            </div>
            <div>
              <span className='dec-config-metric-label'>Process Step Description</span>
              <span>{displayValue(decisionConfig["Process Step Description"])}</span>
            </div>
            <div>
              <span className='dec-config-metric-label'>Next Step</span>
              <span>{displayValue(decisionConfig["Next Step ID"])}</span>
            </div>
            <div>
              <span className='dec-config-metric-label'>Alternate Step</span>
              <span>{displayValue(decisionConfig["Alternate Step ID"])}</span>
            </div>
            <div>
              <span className='dec-config-metric-label'>Connector Label</span>
              <span>{displayValue(decisionConfig["Normalized Connector Label"])}</span>
            </div>
            <div>
              <span className='dec-config-metric-label'>Shape Type</span>
              <span>{displayValue(decisionConfig["Shape Type"])}</span>
            </div>
          </section>
          <section className='process-step__details'>
            {iterations.map((iteration) => (
              <div className='dec-config-iteration' key={iteration}>
                <div className='title'>Iteration {iteration}</div>
                <div className='dec-config-details'>
                  <span className='dec-config-metric-label'>Dec. Select</span>
                  <span>
                    {displayValue(decisionConfig[`Dec. Select itr. ${iteration}`])}
                  </span>
                </div>
                <div className='dec-config-details'>
                  <span className='dec-config-metric-label'>IE Entered</span>
                  <span>
                    {displayValue(decisionConfig[`IE Entered itr. ${iteration}`])}
                  </span>
                </div>
                {[1, 2, 3].map((prediction) => {
                  const key =
                    prediction === 1
                      ? `PY # 1 itr. ${iteration}`
                      : `PY #${prediction} itr. ${iteration}`

                  return (
                    <div className='dec-config-details' key={prediction}>
                      <span className='dec-config-metric-label'>
                        PY #{prediction} itr. {iteration}
                      </span>
                      <span>{displayValue(decisionConfig[key])}</span>
                    </div>
                  )
                })}
              </div>
            ))}
          </section>
        </div>
      ))}
    </div>
  )
}
