import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"
import Header from "./components/Header"
import PP_Data from "./components/PP_Data"
import Form_Data from "./components/Form_Data"
import Form_Config from "./components/Form_Config"
import Form_Log from "./components/Form_Log"
import Error_Pivot from "./components/Error_Pivot"
import Decision_Config from "./components/Decision_Config"

import Nav from "./components/Nav"
import { allData } from "./data/exportData"

function App() {
  const [selectedFormIdUnique, setSelectedFormIdUnique] = useState(
    allData.Form_Config[0].FormIDUnique,
  )

  return (
    <>
      <BrowserRouter>
        <Header
          selectedFormIdUnique={selectedFormIdUnique}
          setSelectedFormIdUnique={setSelectedFormIdUnique}></Header>
        <Nav></Nav>
        <main>
          <Routes>
            <Route
              path='/PP_Data'
              element={<PP_Data selectedFormIdUnique={selectedFormIdUnique}></PP_Data>}></Route>
            <Route
              path='/Form_Data'
              element={<Form_Data selectedFormIdUnique={selectedFormIdUnique} />}></Route>
            <Route
              path='/Form_Config'
              element={
                <Form_Config selectedFormIdUnique={selectedFormIdUnique}></Form_Config>
              }></Route>
            <Route
              path='/Form_Log'
              element={<Form_Log selectedFormIdUnique={selectedFormIdUnique} />}></Route>
            <Route
              path='/Error_Pivot'
              element={
                <Error_Pivot selectedFormIdUnique={selectedFormIdUnique}></Error_Pivot>
              }></Route>
            <Route
              path='/Decision_Config'
              element={
                <Decision_Config selectedFormIdUnique={selectedFormIdUnique}></Decision_Config>
              }></Route>
          </Routes>
        </main>
      </BrowserRouter>
    </>
  )
}

export default App
