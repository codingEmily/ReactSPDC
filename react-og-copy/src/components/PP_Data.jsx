import { getProcessSteps } from "../data/exportData"

import { useState, useEffect } from "react"
export default function PP_Data({ selectedFormIdUnique }) {
  const [processSteps, setProcessSteps] = useState([])

  useEffect(() => {
    setProcessSteps(getProcessSteps(selectedFormIdUnique))
  }, [selectedFormIdUnique])

  console.log(processSteps)

  return (
    <>
      {processSteps?.map((process, index) => (
        <Process_Step key={index} process={process} />
      ))}
    </>
  )
}

//
function Process_Step({ process }) {
  return (
    <>
      {" "}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "200px",
          border: "1px solid black",
          backgroundColor: "white",
        }}>
        <section style={{ display: "flex", flexDirection: "row" }}>
          <div>{process?.ProcessStepId}</div>
          <div>{process?.ProcessStepDescription}</div>
          <div>{process?.NextStepId}</div>
          <div>{process?.AlternateStepId}</div>
          <div>{process?.NormalizedConnectorLabel}</div>
          <div>{process?.ShapeType}</div>
          <div>{process?.Path}</div>
        </section>

        <section style={{ display: "flex", flexDirection: "row" }}>
          <div>
            <span style={{ fontWeight: "bold" }}> Min</span>
            {process?.MinProcessTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}> Med</span>
            {process?.MedianProcessTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Max</span>
            {process?.MaxProcessTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Min</span>
            {process.MinHoldTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Med</span>
            {process?.MedianHoldTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Max</span>
            {process?.MaxHoldTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Min</span>
            {process?.MinWaitTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Med</span>
            {process?.MedianWaitTime}
          </div>
          <div>
            <span style={{ fontWeight: "bold" }}>Max</span>
            {process?.MaxWaitTime}
          </div>
        </section>

        <FA_Box></FA_Box>
      </div>
    </>
  )
}

function FA_Box() {
  return (
    <>
      <div style={{ width: "100px", height: "100px", border: "1px solid orange" }}>
        Form Alignment
      </div>
    </>
  )
}
