import { getFormData, getFormConfig } from "../data/exportData"

export default function Form_Data({ selectedFormIdUnique }) {
  const formData = getFormData(selectedFormIdUnique)
  const formConfig = getFormConfig(selectedFormIdUnique)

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
          </div>{" "}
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
        </section>{" "}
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
        <Form_Data_Group
          title='Timing'
          fields={[
            ["Start", formData?.Start],
            ["End", formData?.Finish],
            ["Duration (hr)", formData?.Duration],
          ]}
        />
        <Form_Data_Group
          title='Work Steps'
          fields={[
            ["WS1", formData?.POI_WS1],
            ["WS2", formData?.POI_WS2],
            ["WS3", formData?.POI_WS3],
          ]}
        />
        <Form_Data_Group
          title='Delays'
          fields={[
            ["Delay 1", formData?.DelayCode1],
            ["Delay 2", formData?.DelayCode2],
            ["Delay 3", formData?.DelayCode3],
          ]}
        />
      </div>
    </>
  )
}

function Form_Data_Group({ title, fields }) {
  return (
    <details className='form-data-group'>
      <summary className='form-data-group__summary'>
        <span className='form-data-group__title'>{title}</span>
        <span className='form-data-group__toggle-label'></span>
      </summary>
      <section className='form-data-group__details'>
        {fields.map(([label, value]) => (
          <div key={label}>
            <span className='process-step__metric-label'>{label}</span>
            {value || "N/A"}
          </div>
        ))}
      </section>
    </details>
  )
}
