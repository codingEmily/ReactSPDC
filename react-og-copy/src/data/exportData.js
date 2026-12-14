import data from "./dec10_nnsy_paint_sample.json" with { type: "json " }
console.log("CHARLES' NEW DATA", data)

export const allData = data
export const decisionConfigData = data.Decision_Config
export const errorPivotData = data.Error_Pivot
export const formConfigData = data.Form_Config
export const formDataData = data.Form_Data
export const formLogData = data.Form_Log
export const ppData = data.PP_Data

export function getFormHeader(uniqueFormID) {
  const form = data.Form_Config.find((form) => form.FormIDUnique === uniqueFormID)
  if (!form) return null
  // return {
  //   FormId: formConfig.FormID,
  //   PoiName: formConfig.POI_Name,
  //   PoiId: formConfig.POI_ID,
  //   FormIdUnique: formConfig.FormIDUnique,
  //   Shipyard: formConfig.Shipyard,
  // }
  return form // edit so that this function does NOT return transformed data bec literally none of the other functions transform the data
}
export function getProcessSteps(uniqueFormID) {
  const processSteps = data.PP_Data.filter((form) => form.FormIDUnique === uniqueFormID)
  if (processSteps.length === 0) return null

  return processSteps
}

export function getFormData(uniqueFormID) {
  const form = data.Form_Data.find((form) => form.FormIDUnique === uniqueFormID)
  if (!form) return null

  return form
}

export function getFormConfig(uniqueFormID) {
  const form = data.Form_Config.find((form) => form.FormIDUnique === uniqueFormID)
  if (!form) return null

  return form
}

export function getFormLog(uniqueFormID) {
  const formLog = data.Form_Log.filter((form) => form.FormIDUnique === uniqueFormID)

  if (formLog.length === 0) return null

  return formLog
}
