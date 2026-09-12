import Table from "./Table";
export default function TableChecks() {
  return (
    <>
      <Table
        celled
        striped
        stackable
        caption="Inventory"
        head={
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Count</th>
          </tr>
        }
        foot={
          <tr>
            <td colSpan={2}>One item</td>
          </tr>
        }
      >
        <tbody>
          <tr>
            <th scope="row">Apples</th>
            <td>3</td>
          </tr>
        </tbody>
      </Table>
      <Table>
        <tbody />
      </Table>
    </>
  );
}
