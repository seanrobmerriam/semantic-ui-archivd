import Grid from "./Grid";

export default function GridExamples() {
  return (
    <>
      <Grid
        data-example="default"
        className="asu-check-example"
        columns={2}
        stackable
      >
        <div className="column">Left</div>
        <div className="column">Right</div>
      </Grid>
      <Grid columns={1}>
        <div className="column">One</div>
      </Grid>
      <Grid columns={3} stackable divided>
        <div className="row">
          <div className="column">First</div>
          <div className="column">Second</div>
          <div className="column">Third</div>
        </div>
      </Grid>
      <Grid columns={16} doubling>
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} className="column">
            {i + 1}
          </div>
        ))}
      </Grid>
    </>
  );
}
