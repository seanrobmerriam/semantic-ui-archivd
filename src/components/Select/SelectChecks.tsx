import Select from "./Select";
export default function SelectChecks() {
  return (
    <>
      <form>
        <label htmlFor="r-size">Size</label>
        <Select
          id="r-size"
          name="size"
          placeholder="Choose size"
          required
          options={[
            { value: "sm", label: "Small" },
            { value: "lg", label: "Large" },
            { value: "xxl", label: "Disabled", disabled: true },
          ]}
        />
        <Select
          aria-label="Multiple"
          name="many"
          multiple
          options={[
            { value: "one", label: "One" },
            { value: "two", label: "Two" },
          ]}
          defaultValue={["one"]}
        />
        <button type="reset">Reset</button>
      </form>
    </>
  );
}
