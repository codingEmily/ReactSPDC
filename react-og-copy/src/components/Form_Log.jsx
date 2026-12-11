import { getFormLog } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Form_Log({ selectedFormIdUnique }) {
  const [formLog, setFormLog] = useState([])

  useEffect(() => {
    setFormLog(getFormLog(selectedFormIdUnique))
  }, [selectedFormIdUnique])
  console.log("Form Log: ", formLog)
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
            {log?.LogCat}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'>Description</span>
            {log?.Description}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'>User ID</span>
            {log?.UserID}
          </div>
          <div>
            {" "}
            <span className='process-step__metric-label'> Timestamp </span>
            {log?.EntryDate}
          </div>
        </section>
      </div>
    </>
  )
}
