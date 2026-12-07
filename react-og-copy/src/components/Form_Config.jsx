import { getFormHeader, getIndividualForm, getFormConfig } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Config({ selectedFormIdUnique }) {
  const [formConfig, setFormConfig] = useState(null)
  const [formHeader, setFormHeader] = useState(null)

  useEffect(() => {
    setFormConfig(getFormConfig(selectedFormIdUnique))
    setFormHeader(getFormHeader(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  // console.log("selected form-Form_Data from Form_Data.jsx", formConfig)
  return (
    <>
      <div className='form-config-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> FormIdUnique</span>
            {formHeader?.FormIdUnique}
          </div>
          <div>
            <span className='process-step__metric-label'> Form ID </span>
            {formHeader?.FormId}
          </div>
          <div>
            <span className='process-step__metric-label'> Shipyard </span>
            {formHeader?.Shipyard}
          </div>
          <div>
            <span className='process-step__metric-label'> Allocation_Method </span>
            {formConfig?.AllocationMethod}
          </div>
          <div>
            <span className='process-step__metric-label'> Status </span>
            {formConfig?.Status}
          </div>
          <div>
            <span className='process-step__metric-label'> Form_Status </span>
            {formConfig?.FormStatus}
          </div>
        </section>
      </div>
    </>
  )
}
