import { useEffect, useState, useMemo } from "react"
import { allData } from "../data/exportData"
import { getFormHeader, getFormConfig } from "../data/exportData"

export default function Header({ selectedFormIdUnique, setSelectedFormIdUnique }) {
  const [formInfo, setFormInfo] = useState(null)

  useEffect(() => {
    setFormInfo(getFormHeader(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  return (
    <>
      <header>
        <div className='form-selector'>
          <div className='logo'>SPDC</div>

          <span className='form-selector__label'>Form</span>
          <select
            value={selectedFormIdUnique}
            onChange={(e) => setSelectedFormIdUnique(e.target.value)}>
            <option value={"SELECT A FORM"} disabled hidden></option>
            {allData.Form_Config.map((form) => (
              <option key={form.FormIDUnique} value={form.FormIDUnique}>
                {form.FormIDUnique} | {form.Form_Status} | {form.FormID}
              </option>
            ))}
          </select>
        </div>

        <div className='form-summary'>
          {/* Left group */}
          <div className='form-summary__group'>
            <div className='form-summary__field'>
              <span className='form-summary__label'>Form Id</span>
              {formInfo?.FormId}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi Name</span>
              {formInfo?.PoiName}
            </div>
          </div>

          {/* Right group */}
          <div className='form-summary__group form-summary__group--right'>
            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi Id</span>
              {formInfo?.PoiId}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>FormId Unique</span>
              {formInfo?.FormIdUnique}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Shipyard</span>
              {formInfo?.Shipyard}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
