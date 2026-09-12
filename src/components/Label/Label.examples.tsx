import Label from "./Label";

export default function LabelExamples() {
  return (
    <>
      <Label data-example="default" className="asu-check-example" color="teal">
        New
      </Label>
      <Label size="lg" variant="basic" detail={12}>
        Downloads
      </Label>
      <Label href="https://example.com">External</Label>
      <Label href="https://example.com" target="_self" rel="author">
        Override
      </Label>
      <Label href="#local" pointing size="sm">
        Local
      </Label>
      <Label circular>3</Label>
    </>
  );
}
