import { getDecConfig } from "../data/exportData"
import { useState, useEffect } from "react"

export default function Decision_Config() {
  // CURRENT PLAN - USE ENTIRELY STATIC PLACEHOLDER FOR THIS COMPONENT, for now
  return (
    <>
      <div className='dec-config-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='dec-config-metric-label'> Work Step Id</span>
            WDS-ADT-GAT
          </div>
          <div>
            <span className='dec-config-metric-label'> Work Step</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Transport</span>
            Bicycle
          </div>
          <div>
            <span className='dec-config-metric-label'> Asset Group</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> SimTo</span>
            n/a
          </div>
          <div>
            <span className='dec-config-metric-label'> Dec_Yes_Prob</span>
            n/a
          </div>
        </section>
      </div>
    </>
  )
}
