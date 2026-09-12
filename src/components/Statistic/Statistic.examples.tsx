import Statistic from "./Statistic";

export default function StatisticExamples() {
  return (
    <>
      <Statistic
        data-example="default"
        className="asu-check-example"
        value={0}
        label="Open issues"
      />
      <Statistic value={123456789} label="Total observations" size="sm" />
      <Statistic
        value="98%"
        label="A longer descriptive label for the completion rate"
        horizontal
        color="teal"
      />
    </>
  );
}
