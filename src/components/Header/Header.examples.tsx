import Header from "./Header";

export default function HeaderExamples() {
  return (
    <>
      <Header
        data-example="default"
        className="asu-check-example"
        level={2}
        dividing
      >
        Account
      </Header>
      <Header>Default heading</Header>
      <Header level={1} size="lg">
        Level one
      </Header>
      <Header level={3} color="teal">
        Level three
      </Header>
      <Header level={4}>Level four</Header>
      <Header level={5}>Level five</Header>
      <Header level={6}>Level six</Header>
      <Header block subheader="Manage preferences">
        Settings
      </Header>
    </>
  );
}
