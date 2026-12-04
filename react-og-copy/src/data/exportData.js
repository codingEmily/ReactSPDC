import hydroblastData from "./Hydroblast.json" with { type: "json" }

// export const forms = correctedData.Forms
// export const allProcessSteps = correctedData.Forms.ProcessSteps

export const forms = hydroblastData.Forms
export const allProcessSteps = hydroblastData.Forms.ProcessSteps

export function getFormData(uniqueFormID) {
  const form = forms.find((form) => form.FormIdUnique === uniqueFormID)
  if (!form) return null
  return {
    FormId: form.FormId,
    PoiName: form.PoiName,
    PoiId: form.PoiId,
    FormIdUnique: form.FormIdUnique,
    Shipyard: form.Shipyard,
  }
}

export function getIndividualForm(uniqueFormID) {
  const form = forms.find((form) => form.FormIdUnique === uniqueFormID)
  if (!form) return null

  return form
}

export function getProcessSteps(uniqueFormID) {
  const form = forms.find((form) => form.FormIdUnique === uniqueFormID)
  if (!form) return null

  return form.ProcessSteps
}
console.log(getProcessSteps("NNSY0881"))
