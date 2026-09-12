import Radio from "./Radio";
export default function RadioChecks() {
  return (
    <>
      <form>
        <fieldset>
          <legend>Size</legend>
          <Radio
            id="r-small"
            name="size"
            value="small"
            label="Small"
            defaultChecked
          />
          <Radio id="r-large" name="size" value="large" label="Large" />
          <Radio
            id="r-disabled"
            name="size"
            value="disabled"
            label="Disabled"
            disabled
          />
        </fieldset>
        <button type="reset">Reset</button>
      </form>
    </>
  );
}
