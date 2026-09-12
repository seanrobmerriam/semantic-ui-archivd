## Astro Component Implementation

```astro

<!--  API Examples: */ -->

<Navbar />

<Navbar variant="secondary" />

<Navbar variant="pointing" />

<Navbar variant="tabular" />

<Navbar variant="text" />

<Navbar inverted />

<Navbar color="blue" />

<Navbar position="top" />

<Navbar position="bottom" />

<Navbar borderless />

<Navbar compact />

<Navbar stackable />

<Navbar
  variant="secondary"
  color="blue"
  inverted
  position="top"/
/>/
i

<!-- E.g. the variant: -->

navbarVariants({
  variant: 'secondary',
  color: 'blue',
  inverted: true,
  position: 'top',
});

<!-- Produces: -->

<Fragment tag class="ui menu asu-navbar secondary blue inverted fixed top">


```

## React Implementation

```astro

<Navbar
  variant="secondary"
  brand={
    <a href="/">
      Astro Semantic UI
    </a>
  }
  start={
    <>
      <a className="item" href="/docs">
        Docs
      </a>

      <a className="item" href="/components">
        Components
      </a>
    </>
  }
  end={
    <a className="item" href="/github">
      GitHub
    </a>
  }
/>
```