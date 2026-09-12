import List from "./List";

export default function ListExamples() {
  return (
    <>
      <List data-example="default" className="asu-check-example" ordered>
        <li className="item">First step</li>
        <li className="item">
          Second step
          <ul className="list">
            <li className="item">Nested step</li>
          </ul>
        </li>
      </List>
      <List divided relaxed>
        <li className="item">
          <div className="content">
            <div className="header">Shipping</div>
            <div className="description">Ships tomorrow</div>
          </div>
        </li>
        <li className="item">Returns</li>
      </List>
      <List horizontal bulleted>
        <li className="item">One</li>
        <li className="item">Two</li>
      </List>
    </>
  );
}
