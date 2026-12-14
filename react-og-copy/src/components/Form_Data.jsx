import { getFormData, getFormConfig } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Data({ selectedFormIdUnique }) {
  const [formData, setFormData] = useState(null)
  const [formConfig, setFormConfig] = useState(null)

  useEffect(() => {
    setFormData(getFormData(selectedFormIdUnique))
    setFormConfig(getFormConfig(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  // console.log("selected form-Form_Data from Form_Data.jsx", formData)
  return (
    <>
      <div className='form-data-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Form Data ID</span>
            {formData?.FormID || "Not Found"}
          </div>{" "}
          <div>
            <span className='process-step__metric-label'> POI</span>
            {formConfig?.POI_ID || "Not Found"}
          </div>
        </section>
        {/*  */}
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Start</span>
            {formData?.Start || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> End </span>
            {formData?.Finish || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> {"Duration (hr)"} </span>
            {formData?.Duration || "N/A"}
          </div>
        </section>

        {/*  */}
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> Resources</span>
            {formData?.Resources || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> simTo </span>
            {formData?.SimTo || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> AssetGroup </span>
            {formData?.AssetGroup || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> WS1</span>
            {formData?.POI_WS1 || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> WS2 </span>
            {formData?.POI_WS2 || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> WS3 </span>
            {formData?.POI_WS3 || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 1</span>
            {formData?.DelayCode1 || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 2</span>
            {formData?.DelayCode2 || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> Delay 3 </span>
            {formData?.DelayCode3 || "N/A"}
          </div>
        </section>

        <section className='process-step__details'>
          {" "}
          <div>
            <span className='process-step__metric-label'> WC</span>
            {formData?.["WC Match"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> {"WC/AF"} </span>
            {formData?.["WC/AF Match"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> {"WC/AG"} </span>
            {formData?.["WC/AG Match"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> AF </span>
            {formData?.["AF Match"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'> AG </span>
            {formData?.["AG Match"] || "N/A"}
          </div>
        </section>
      </div>
    </>
  )
}
