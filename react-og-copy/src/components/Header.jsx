import { useEffect, useState, useMemo } from "react"
import { allData } from "../data/exportData"
import { getFormConfig } from "../data/exportData"

export default function Header({ selectedFormIdUnique, setSelectedFormIdUnique }) {
  const [configInfo, setConfigInfo] = useState(null)

  useEffect(() => {
    setConfigInfo(getFormConfig(selectedFormIdUnique))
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
              {configInfo?.FormID}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi Name</span>
              {configInfo?.POI_Name}
            </div>
          </div>

          {/* Right group */}
          <div className='form-summary__group form-summary__group--right'>
            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi ID</span>
              {configInfo?.POI_ID}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>FormId Unique</span>
              {configInfo?.FormIDUnique}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Shipyard</span>
              {configInfo?.Shipyard}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
