import { jsx } from "@b9g/crank/standalone";

export function Footer() {
  return jsx`
    <footer class="footer">
      <div>
        <a href="https://github.com/bikeshaving/repeater">GitHub</a>
        <a href="https://www.npmjs.com/package/@repeaterjs/repeater">NPM</a>
        <a href="/docs/quickstart/">Docs</a>
      </div>
      <small>A <a href="https://bikeshaving.org">Bike Shaving</a> project</small>
      <small>Copyright © ${new Date().getFullYear()} Brian Kim</small>
    </footer>
  `;
}
