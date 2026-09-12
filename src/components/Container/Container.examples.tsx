import Container from "./Container";

export default function ContainerExamples() {
  return (
    <>
      <Container data-example="default" className="asu-check-example" text>
        Readable content
      </Container>
      <Container fluid textAlign="right" data-example="fluid">
        Fluid content
      </Container>
      <Container textAlign="center">Centered content</Container>
    </>
  );
}
