import Input from "./Input";
export default function InputChecks() {
  return (
    <>
      <form>
        <label htmlFor="r-email">Email</label>
        <Input id="r-email" name="email" type="email" required />
        <Input aria-label="Busy" loading error nativeSize={12} />
        <Input aria-label="Disabled" disabled />
        <button type="reset">Reset</button>
      </form>
    </>
  );
}
