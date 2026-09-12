import Badge from "./Badge";

export default function BadgeExamples() {
  return (
    <>
      <Badge data-example="default" className="asu-check-example" circular>
        0
      </Badge>
      <Badge variant="basic" color="teal" size="lg">
        Ready
      </Badge>
      <Badge size="sm">Count</Badge>
    </>
  );
}
