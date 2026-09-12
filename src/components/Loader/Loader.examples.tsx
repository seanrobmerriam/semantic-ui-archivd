import Loader from "./Loader";

export default function LoaderExamples() {
  return (
    <>
      <Loader
        data-example="default"
        className="asu-check-example"
        label="Loading results"
      />
      <Loader active={false} label="Inactive loader" />
      <Loader centered size="lg" label="Loading more" />
      <Loader size="sm" />
    </>
  );
}
