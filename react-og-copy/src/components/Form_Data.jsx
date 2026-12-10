import { getFormData, getFormHeader } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Data({ selectedFormIdUnique }) {
  const [formData, setFormData] = useState(null)
  const [formHeader, setFormHeader] = useState(null)

  useEffect(() => {
    setFormData(getFormData(selectedFormIdUnique))
    setFormHeader(getFormHeader(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  // console.log("selected form-Form_Data from Form_Data.jsx", formData)
  return (
    <>
      <div className='form-data-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Form Data ID</span>
            {formData?.FormDataId}
          </div>{" "}
          <div>
            <span className='process-step__metric-label'> POI</span>
            {formHeader?.PoiId}
          </div>
        </section>
        {/*  */}
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Start</span>
            {formData?.Start}
          </div>
          <div>
            <span className='process-step__metric-label'> End </span>
            {formData?.End}
          </div>
          <div>
            <span className='process-step__metric-label'> {"Duration (hr)"} </span>
            {formData?.DurationHr}
          </div>
        </section>

        {/*  */}
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Resources</span>
            {formData?.Resources}
          </div>
          <div>
            <span className='process-step__metric-label'> simTo </span>
            {formData?.SimTo}
          </div>
          <div>
            <span className='process-step__metric-label'> AssetGroup </span>
            {formData?.AssetGroup}
          </div>
          {/* BELOW IS UNDONE, remove when done */}
          <div>
            <span className='process-step__metric-label'> WS1</span>
            {formData?.Ws1}
          </div>
          <div>
            <span className='process-step__metric-label'> WS2 </span>
            {formData?.Ws2}
          </div>
          <div>
            <span className='process-step__metric-label'> WS3 </span>
            {formData?.Ws3}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 1</span>
            {formData?.DelayCode1}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 2</span>
            {formData?.DelayCode2}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 3 </span>
            {formData?.DelayCode3}
          </div>
        </section>

        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> WC</span>Y
          </div>
          <div>
            <span className='process-step__metric-label'> {"WCAF"} </span>Y
          </div>
          <div>
            <span className='process-step__metric-label'> {"WC/AG"} </span>Y
          </div>
          <div>
            <span className='process-step__metric-label'> AF </span>Y
          </div>
          <div>
            <span className='process-step__metric-label'> AG </span>Y
          </div>
        </section>
      </div>
    </>
  )
}
