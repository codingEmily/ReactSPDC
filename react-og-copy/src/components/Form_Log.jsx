import { getFormLog } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Log({ selectedFormIdUnique }) {
  const [formLog, setFormLog] = useState([])

  useEffect(() => {
    setFormLog(getFormLog(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  return (
    <>
      {formLog?.map((log, index) => (
        <Each_Log key={index} log={log} count={index + 1} />
      ))}
    </>
  )
}

//
function Each_Log({ log, count }) {
  return (
    <>
      {" "}
      <div className='form-log-box'>
        <span className='title'>
          {"Log  "}
          {count}
        </span>
        <section className='process-step__details'>
          <div>
            {" "}
            <span className='process-step__metric-label'> Log Action</span>
            {log?.Action}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'>Description</span>
            {log?.Note}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'>User ID</span>
            {log?.User}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'> Timestamp </span>
            {log?.Timestamp}
          </div>
        </section>
      </div>
    </>
  )
}
