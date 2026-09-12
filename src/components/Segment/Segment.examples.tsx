import Segment from "./Segment";

export default function SegmentExamples() {
  return (
    <>
      <Segment
        data-example="default"
        className="asu-check-example"
        variant="raised"
      >
        Summary
      </Segment>
      <Segment variant="stacked">Stacked</Segment>
      <Segment variant="piled">Piled</Segment>
      <Segment basic padded compact>
        Basic compact padded
      </Segment>
      <Segment inverted>Inverted</Segment>
      <Segment loading aria-label="Loading summary">
        Pending summary
      </Segment>
      <Segment color="teal">Colored</Segment>
    </>
  );
}
