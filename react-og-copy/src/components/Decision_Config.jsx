import { useState, useEffect } from "react"

export default function Decision_Config() {
  // CURRENT PLAN - USE ENTIRELY STATIC PLACEHOLDER FOR THIS COMPONENT, for now
  return (
    <>
      <div className='dec-config-box'>
        <section className='process-step__details'>
          {" "}
          <div>
            <span className='dec-config-metric-label'> Process Step</span>
            <span>PS-330</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Process Step Decs.</span>
            <span>NDT accept / reject decision</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Next Step</span>
            <span>PS-340</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Alternate Step</span>
            <span>PS-320</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Connector Label</span>
            <span>NDT pass? → Outfit</span>
          </div>
          <div>
            <span className='dec-config-metric-label'> Shape Type</span>
            <span>Decision</span>
          </div>
        </section>
        {/*ITERATIONS  */}
        <section className='process-step__details'>
          <div className='dec-config-iteration'>
            <div className='title'>Iteration 1</div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> Dec. Select</span>
              <span>No</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> IE Entered</span>
              <span>2 UT indications</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #1 itr. 1</span>
              <span>UT_Fail</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #2 itr. 1</span>
              <span>Repair_Required</span>
            </div>{" "}
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #3 itr. 1</span>
              <span>N/A</span>
            </div>
          </div>
          {/*  */}
          <div className='dec-config-iteration'>
            <div className='title'>Iteration 2</div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> Dec. Select</span>
              <span>Yes</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> IE Entered</span>
              <span>Repairs accepted</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #1 itr. 1</span>
              <span>UT_Pass</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #2 itr. 1</span>
              <span>MT_Pass</span>
            </div>{" "}
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #3 itr. 1</span>
              <span>N/A</span>
            </div>
          </div>
          {/*  */}
          <div className='dec-config-iteration'>
            <div className='title'>Iteration 3</div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> Dec. Select</span>
              <span>Yes</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> IE Entered</span>
              <span>Final NDT clear</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #1 itr. 1</span>
              <span>UT_Fail</span>
            </div>
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #2 itr. 1</span>
              <span>Repair_Required</span>
            </div>{" "}
            <div className='dec-config-details'>
              <span className='dec-config-metric-label'> PY #3 itr. 1</span>
              <span></span>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
