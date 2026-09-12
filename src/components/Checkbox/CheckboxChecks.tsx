import Checkbox from "./Checkbox";
export default function CheckboxChecks() {
  return (
    <>
      <form>
        <Checkbox id="r-terms" name="terms" label="Accept terms" />
        <Checkbox id="r-disabled" label="Disabled" disabled />
        <Checkbox
          id="r-toggle"
          label="Toggle"
          variant="toggle"
          defaultChecked
        />
        <Checkbox id="r-slider" label="Slider" variant="slider" />
        <button type="reset">Reset</button>
      </form>
    </>
  );
}
