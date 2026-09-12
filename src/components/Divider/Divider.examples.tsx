import Divider from "./Divider";

export default function DividerExamples() {
  return (
    <>
      <Divider data-example="default" className="asu-check-example" horizontal>
        Or
      </Divider>
      <Divider />
      <Divider hidden />
      <Divider fitted />
      <Divider section />
    </>
  );
}
