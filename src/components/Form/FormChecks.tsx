import Form from "./Form";
export default function FormChecks() {
  return (
    <>
      <Form action="/submit" method="post">
        <div className="field">
          <label htmlFor="r-email">Email</label>
          <input id="r-email" name="email" type="email" required />
        </div>
        <button type="submit">Submit</button>
      </Form>
    </>
  );
}
