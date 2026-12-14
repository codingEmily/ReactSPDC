import { getErrorPivot } from "../data/exportData"

export default function Error_Pivot() {
  const errorPivot = getErrorPivot()

  return (
    <div className='error-pivot-box'>
      <div className='error-pivot-form'>
        <table className='error-pivot-table'>
          <colgroup>
            <col span='6' />
          </colgroup>
          <thead>
            <tr>
              <th scope='col'>Form ID Unique</th>
              <th scope='col'>Form Data Error</th>
              <th scope='col'>Database Error</th>
              <th scope='col'>POI Error</th>
              <th scope='col'>Python Logic Error</th>
              <th scope='col'>Total</th>
            </tr>
          </thead>
          <tbody>
            {errorPivot.map((log) => (
              <tr key={log.FormIDUnique}>
                <th scope='row'>{log.FormIDUnique}</th>
                <td>{log["FORM DATA ERROR"]}</td>
                <td>{log["DATABASE ERROR"]}</td>
                <td>{log["POI ERROR"]}</td>
                <td>{log["PYTHON LOGIC ERROR"]}</td>
                <td>{log.Total_Count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
