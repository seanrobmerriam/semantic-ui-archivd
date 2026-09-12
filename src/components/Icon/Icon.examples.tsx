import Icon from "./Icon";

export default function IconExamples() {
  return (
    <>
      <Icon
        data-example="default"
        className="asu-check-example"
        name="search"
        decorative={false}
        label="Search"
      />
      <Icon name="check" />
      <Icon
        name="spinner"
        loading
        size="lg"
        decorative={false}
        label="Working"
      />
      <Icon name="close" disabled size="sm" />
    </>
  );
}
