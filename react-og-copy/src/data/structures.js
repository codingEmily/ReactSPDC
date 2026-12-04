import data from "./NNSY_process.json" with { type: "json" }

export const forms = data.forms

export function getFormData(uniqueFormID) {
  const form = forms.find((form) => form.FormIDUnique === uniqueFormID)
  if (!form) return null
  return {
    FormID: form.FormID,
    PoiName: form.POI_Name,
    PoiID: form.POI_ID,
    FormIDUnique: form.FormIDUnique,
    Shipyard: form.Shipyard,
  }
}
// console.log("Forms", forms)

export function getProcessSteps(uniqueFormID) {
  const form = forms.find((form) => form.FormIDUnique === uniqueFormID)

  if (!form) return null

  return form.processSteps.map((step) => ({
    PD_Index: step.PD_Index,
    ProcessStepID: step["Process Step ID"],
    ProcessStepDescription: step["Process Step Description"],
    NextStepID: step["Next Step ID"],
    AltStepID: step["Alternate Step ID"],
    Connector: step["Normalized Connector Label"],
    ShapeType: step["Shape Type"],
    Path: step.Path,
    //
    WC: step["WC (sec)"],
    WC_AF: step["WC/AF (sec)"],
    WC_AG: step["WC/AG (sec)"],
    AF: step["AF (sec)"],
    AG: step["AG (sec)"],
    //
    FormID: step.FormID,
    //
    MinProcessTime: step["Min Process Time"],
    MedianProcessTime: step["Median Process Time"],
    MaxProcessTime: step["Max Process Time"],
    MinHoldTime: step["Min Hold Time"],
    MedianHoldTime: step["Median Hold Time"],
    MaxHoldTime: step["Max Hold Time"],
    MinWaitTime: step["Min Wait Time"],
    MedianWaitTime: step["Median Wait Time"],
    MaxWaitTime: step["Max Wait Time"],
    //
    WorkStepID: step.Work_Step_ID,
    WorkStep: step.Work_Step,
    TransportMethod: step["Transport Method"],
    AssetGroup: step.AssetGroup,
    SimTo: step.SimTo,
    AssetFamily: step.AssetFamily,
    DecYesProbAvg: step.Dec_YES_Prob_Avg,
    LocationID: step.Location_ID,
    Resources: step.Resources,
    EquipLoc1: step["Machine, Equipment, Tool/Fixture, Location ID & Description #1"],
    EquipLoc2: step["Machine, Equipment, Tool/Fixture, Location ID & Description #2"],
    DecSelectItr1: step["Dec. Select itr. 1"],
    IEEnteredItr1: step["IE Entered itr. 1"],
    PY1Itr1: step["PY # 1 itr. 1"],
    PY2Itr1: step["PY #2 itr. 1"],
    PY3Itr1: step["PY #3 itr. 1"],
  }))
}

// export function getProcessSteps(uniqueFormID) {
//   const form = forms.find((form) => form.FormIDUnique === uniqueFormID)
//   if (!form) return null

//   return form.processSteps
// }
// console.log(getProcessSteps("NNSY0881"))
// console.log("Process Data", getProcessSteps("NNSY0881"))
