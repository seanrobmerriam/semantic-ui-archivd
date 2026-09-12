import Card from "../../components/Card/Card";
export default function CardExamples() {
  return (
    <>
      <Card
        id="react-card"
        data-example="full"
        variant="raised"
        fluid
        image={<span>Media</span>}
        header={<span>Account</span>}
        meta={<span>Updated today</span>}
        extra={<span>Extra information</span>}
      >
        Account overview
      </Card>
      <Card data-testid="empty" />
      <Card href="https://example.com" download="report" hrefLang="en">
        External
      </Card>
      <Card href="https://example.com" target="_self" rel="author">
        Override
      </Card>
      {(["default", "raised", "outline", "flat"] as const).map((variant) => (
        <Card key={variant} variant={variant}>
          {variant}
        </Card>
      ))}
    </>
  );
}
