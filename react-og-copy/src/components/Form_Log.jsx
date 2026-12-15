import { getFormLog } from "../data/exportData"

export default function Form_Log({ selectedFormIdUnique }) {
  const formLog = getFormLog(selectedFormIdUnique) || []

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
    <div className='form-log-box'>
      <span className='process-step__number' aria-label={`Log ${count}`}>
        {count}
      </span>
      <div className='form-log-content'>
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
    </div>
  )
}
