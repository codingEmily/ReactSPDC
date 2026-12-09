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
          {/*  */}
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
        <Times_Box process={process}></Times_Box>

        <FA_Box></FA_Box>
      </div>
    </>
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
            <span>{process?.MinProcessTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'> Med</span>
            <span>{process?.MedianProcessTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span>{process?.MaxProcessTime}</span>
          </div>
        </section>
        {/*  */}
        <section className='times-sections'>
          {" "}
          <div className='title'>Hold Time</div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Min</span>
            <span> {process.MinHoldTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Med</span>
            <span> {process?.MedianHoldTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span>{process?.MaxHoldTime}</span>
          </div>
        </section>
        {/*  */}
        <section className='times-sections'>
          <div className='title'>Wait Time</div>

          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Min</span>
            <span>{process?.MinWaitTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Med</span>
            <span> {process?.MedianWaitTime}</span>
          </div>
          <div className='times-details-boxes'>
            <span className='process-step__metric-label'>Max</span>
            <span> {process?.MaxWaitTime}</span>
          </div>
        </section>
      </section>
    </>
  )
}

function FA_Box() {
  return (
    <>
      <section className='fa-box'>
        <div className='title fa-title'>Form Alignment</div>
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
