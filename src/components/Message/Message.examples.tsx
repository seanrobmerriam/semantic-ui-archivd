import Message from "./Message";

export default function MessageExamples() {
  return (
    <>
      <Message
        data-example="default"
        className="asu-check-example"
        variant="info"
      >
        Your changes are saved locally.
      </Message>
      <Message variant="success">Saved</Message>
      <Message variant="warning">Check the details</Message>
      <Message variant="error">Something failed</Message>
      <Message compact floating>
        Compact floating message
      </Message>
      <Message attached role="status" header="Update">
        New content
      </Message>
    </>
  );
}
