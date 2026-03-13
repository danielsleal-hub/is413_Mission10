import { useEffect, useState } from "react"

function BowlerTable() {

  const [bowlers, setBowlers] = useState([])

  useEffect(() => {
    fetch("https://localhost:7166/Bowling")
      .then((response) => response.json())
      .then((data) => setBowlers(data))
  }, [])

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Team</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {bowlers.map((b) => (
            <tr key={b.bowlerId}>
              <td>
                {b.bowlerFirstName} {b.bowlerMiddleInit} {b.bowlerLastName}
              </td>
              <td>{b.teamName}</td>
              <td>{b.bowlerAddress}</td>
              <td>{b.bowlerCity}</td>
              <td>{b.bowlerState}</td>
              <td>{b.bowlerZip}</td>
              <td>{b.bowlerPhoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default BowlerTable