import { getProcessSteps } from "../data/exportData"

export default function PP_Data({ selectedFormIdUnique }) {
  const processSteps = getProcessSteps(selectedFormIdUnique)

  console.log("PROCESS STEPS", processSteps, "UNIQUE FORM ID", selectedFormIdUnique)

  return (
    <>
      {processSteps?.map((process, index) => (
        <Process_Step key={index} process={process} count={index + 1} />
      ))}
    </>
  )
}

//
function Process_Step({ process, count }) {
  return (
    <details className='process-step-box'>
      <summary className='process-step__summary'>
        <span className='process-step__number'>{count}</span>
        <section className='process-step__details process-step__summary-details'>
          <div>
            <span className='process-step__metric-label'>Process Step</span>
            {process?.["Process Step ID"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'>Process Step Desc.</span>
            {process?.["Process Step Description"] || "N/A"}
          </div>
          <div>
            <span className='process-step__metric-label'>Next Step</span>
            {process?.["Next Step ID"] || "N/A"}
          </div>
        </section>
        <span className='process-step__toggle-label'></span>
      </summary>
      <div className='process-step__expanded'>
        <div className='process-step-details-box'>
          <section className='process-step__details'>
            <div>
              <span className='process-step__metric-label'>Alternate Step Id</span>
              {process?.["Alternate Step ID"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Connector</span>
              {process?.["Normalized Connector Label"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Shape Type</span>
              {process?.["Shape Type"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Path</span>
              {process?.["Path"] || "N/A"}
            </div>
          </section>
          <section className='process-step__details'>
            <div>
              <span className='process-step__metric-label'>Work Step Id</span>
              {process?.["Work_Step_ID"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Work Step</span>
              {process?.["Work_Step"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Transport</span>
              {process?.["Transport Method"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Asset Group</span>
              {process?.["AssetGroup"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>SimTo</span>
              {process?.["SimTo"] || "N/A"}
            </div>
            <div>
              <span className='process-step__metric-label'>Dec_Yes_Prob</span>
              {process?.["Dec_YES_Prob_Avg"] || "N/A"}
            </div>
          </section>
        </div>
        <Times_Box process={process}></Times_Box>
        <FA_Box process={process}></FA_Box>
      </div>
    </details>
  )
}

function Times_Box({ process }) {
  return (
    <>
      <section className='times-box'>
        <section className='times-sections'>
          {" "}
          <div className='title'>Process Time</div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'> Min</span>
            <span>{process?.["Min Process Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'> Med</span>
            <span>{process?.["Medain Process Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span>{process?.["Max Process Time"] || "N/A"}</span>
          </div>
        </section>
        {/*  */}
        <section className='times-sections'>
          {" "}
          <div className='title'>Hold Time</div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Min</span>
            <span>{process?.["Min Hold Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Med</span>
            <span>{process?.["Medain Hold Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span>{process?.["Max Hold Time"] || "N/A"}</span>
          </div>
        </section>
        {/*  */}
        <section className='times-sections'>
          <div className='title'>Wait Time</div>

          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Min</span>
            <span>{process?.["Min Wait Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Med</span>
            <span>{process?.["Medain Wait Time"] || "N/A"}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span>{process?.["Max Wait Time"] || "N/A"}</span>
          </div>
        </section>
      </section>
    </>
  )
}

function FA_Box({ process }) {
  return (
    <>
      <section className='fa-box'>
        <div className=' fa-title title'>FORM ALIGNMENT</div>
        <div>
          <span className='process-step__metric-label'>Location</span>
          <span>{process?.["Location_ID"] || "N/A"}</span>
        </div>
        <div>
          <span className='process-step__metric-label'> Resources</span>
          <span>{process?.["Resources"] || "N/A"}</span>
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> {"WC(sec)"} </span>
          <span>{process?.["WC (sec)"] || "N/A"}</span>
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> WC/AF sec</span>
          <span>{process?.["WC/AF (sec)"] || "N/A"}</span>
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> AF</span>
          <span>{process?.["AF (sec)"] || "N/A"}</span>
        </div>
        <div>
          <span className='process-step__metric-label'> AG</span>
          <span>{process?.["AC (sec)"] || "N/A"}</span>
        </div>
      </section>
    </>
  )
}
