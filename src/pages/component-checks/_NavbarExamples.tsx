import Navbar from "../../components/Navbar/Navbar";
export default function NavbarExamples() {
  return (
    <>
      <Navbar
        id="react-nav"
        data-example="nav"
        variant="secondary"
        stackable
        brand={<a href="/">ASU</a>}
        start={
          <a className="item" href="/" aria-current="page">
            Home
          </a>
        }
        end={
          <a className="item" href="/account">
            Account
          </a>
        }
      >
        <a className="item" href="/docs">
          Docs
        </a>
      </Navbar>
      <Navbar aria-label="Secondary links" variant="pointing">
        <a className="active item" href="/">
          Overview
        </a>
      </Navbar>
    </>
  );
}
