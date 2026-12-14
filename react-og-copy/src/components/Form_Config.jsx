import { getFormConfig } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Config({ selectedFormIdUnique }) {
  const [formConfig, setFormConfig] = useState(null)

  useEffect(() => {
    setFormConfig(getFormConfig(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  // console.log("selected form-Form_Data from Form_Data.jsx", formConfig)
  return (
    <>
      <div className='form-config-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> FormIdUnique</span>
            {formConfig?.FormIDUnique}
          </div>
          <div>
            <span className='process-step__metric-label'> Form ID </span>
            {formConfig?.FormID}
          </div>
          <div>
            <span className='process-step__metric-label'> Shipyard </span>
            {formConfig?.Shipyard}
          </div>
          <div>
            <span className='process-step__metric-label'> Allocation_Method </span>
            {formConfig?.Allocation_Method}
          </div>
          <div>
            <span className='process-step__metric-label'> Status </span>
            {formConfig?.Status}
          </div>
          <div>
            <span className='process-step__metric-label'> Form_Status </span>
            {formConfig?.Form_Status}
          </div>
        </section>
      </div>
    </>
  )
}
