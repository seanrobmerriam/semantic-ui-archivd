import Alert from "./Alert";

export default function AlertExamples() {
  return (
    <>
      <Alert
        data-example="default"
        className="asu-check-example"
        variant="error"
        title="Save failed"
      >
        Try again.
      </Alert>
      <Alert>Information</Alert>
      <Alert variant="success" title="Saved">
        Ready
      </Alert>
      <Alert variant="warning">Check the details</Alert>
      <Alert variant="error" role="status">
        Custom role
      </Alert>
    </>
  );
}
