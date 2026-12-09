import { getProcessSteps } from "../data/exportData"
import { useState, useEffect } from "react"

export default function PP_Data({ selectedFormIdUnique }) {
  const [processSteps, setProcessSteps] = useState([])

  useEffect(() => {
    setProcessSteps(getProcessSteps(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  // console.log(processSteps)

  return (
    <>
      {processSteps?.map((process, index) => (
        <Process_Step key={index} process={process} index={index + 1} />
      ))}
    </>
  )
}

//
function Process_Step({ process, index }) {
  return (
    <>
      {" "}
      <div className='process-step-box'>
        <h1>{index}</h1>
        <div className='process-step-details-box'>
          <section className='process-step__details'>
            <div>
              {" "}
              <span className='process-step__metric-label'> Process Step</span>
              {process?.ProcessStepId}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Procss Step Desc.</span>
              {process?.ProcessStepDescription}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Next Step</span>
              {process?.NextStepId}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Alternate Step Id</span>
              {process?.AlternateStepId}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Connector</span>
              {process?.Connector}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Shape Type</span>
              {process?.ShapeType}
            </div>
            <div>
              {" "}
              <span className='process-step__metric-label'> Path</span>
              {process?.Path}
            </div>
          </section>

          <section className='process-step__timings'>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'> Min</span>
              {process?.MinProcessTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'> Med</span>
              {process?.MedianProcessTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Max</span>
              {process?.MaxProcessTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Min</span>
              {process.MinHoldTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Med</span>
              {process?.MedianHoldTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Max</span>
              {process?.MaxHoldTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Min</span>
              {process?.MinWaitTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Med</span>
              {process?.MedianWaitTime}
            </div>
            <div className='process-step__metric'>
              <span className='process-step__metric-label'>Max</span>
              {process?.MaxWaitTime}
            </div>
          </section>

          <section className='process-step__details'>
            {" "}
            <div>
              <span className='process-step__metric-label'> Work Step Id</span>
              WDS-ADT-GAT
            </div>
            <div>
              <span className='process-step__metric-label'> Work Step</span>
              {process?.ProcessStepDescription.trim().split(/\s+/).slice(0, 2).join(" ")}
            </div>
            <div>
              <span className='process-step__metric-label'> Transport</span>
              Bicycle
            </div>
            <div>
              <span className='process-step__metric-label'> Asset Group</span>
              {process?.EquipLoc1}
            </div>
            <div>
              <span className='process-step__metric-label'> SimTo</span>
              n/a
            </div>
            <div>
              <span className='process-step__metric-label'> Dec_Yes_Prob</span>
              n/a
            </div>
          </section>
        </div>
        <FA_Box></FA_Box>
      </div>
    </>
  )
}

function FA_Box() {
  return (
    <>
      <section className='fa-box'>
        <div>
          <span className='process-step__metric-label'>Location</span>
          ING-PANEL1
        </div>
        <div>
          <span className='process-step__metric-label'> Resources</span>
          Panel line, Gantry (2), Fitters (20)
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> {"WC(sec)"} </span>
          Structural
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> WC/AF sec</span>
          792000
        </div>{" "}
        <div>
          <span className='process-step__metric-label'> AF</span>
          720000
        </div>
        <div>
          <span className='process-step__metric-label'> AG</span>
          684000
        </div>
      </section>
    </>
  )
}
