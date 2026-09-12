import Textarea from "./Textarea";
export default function TextareaChecks() {
  return (
    <>
      <form>
        <label htmlFor="r-notes">Notes</label>
        <Textarea
          id="r-notes"
          name="notes"
          rows={4}
          defaultValue={"First line\n<script>escaped</script>"}
          required
        />
        <Textarea aria-label="Disabled" disabled />
        <button type="reset">Reset</button>
      </form>
    </>
  );
}
