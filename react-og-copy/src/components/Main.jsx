import { useEffect, useState, useMemo } from "react"
import { forms } from "../data/exportData"
import { getFormData } from "../data/exportData"
import PP_Data from "./PP_Data"

export default function Main() {
  const [selectedFormIdUnique, setSelectedFormIdUnique] = useState("NNSY0881")
  const [formData, setFormData] = useState(null)

  useEffect(() => {
    setFormData(getFormData(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  return (
    <>
      <header>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}>
          <span style={{ marginRight: "6px", fontWeight: "bold" }}>Form</span>
          <select
            value={selectedFormIdUnique}
            onChange={(e) => setSelectedFormIdUnique(e.target.value)}>
            <option value={""} disabled hidden></option>
            {forms.map((form) => (
              <option key={form.FormIdUnique} value={form.FormIdUnique}>
                {form.FormIdUnique} | {form.FormStatus} | {form.FormId}
              </option>
            ))}
          </select>
        </div>

        <div className='form-summary'>
          {/* Left group */}
          <div className='form-summary__group'>
            <div className='form-summary__field'>
              <span className='form-summary__label'>Form Id</span>
              {formData?.FormId}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi Name</span>
              {formData?.PoiName}
            </div>
          </div>

          {/* Right group */}
          <div className='form-summary__group form-summary__group--right'>
            <div className='form-summary__field'>
              <span className='form-summary__label'>Poi Id</span>
              {formData?.PoiId}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>FormId Unique</span>
              {formData?.FormIdUnique}
            </div>

            <div className='form-summary__field'>
              <span className='form-summary__label'>Shipyard</span>
              {formData?.Shipyard}
            </div>
          </div>
        </div>
      </header>
      <PP_Data selectedFormIdUnique={selectedFormIdUnique}></PP_Data>
    </>
  )
}
