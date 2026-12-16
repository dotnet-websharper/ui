# WebSharper.UI.TypeScript.Tests

Checks that the TypeScript output of WebSharper.UI compiles: WebSharper.UI, its templating runtime and the web tests are
built with TypeScript output (`WebSharperTypeScriptOutput`, set for the whole repository in `Directory.Build.props`, so
the packages carry the `.ts` modules next to the `.js` ones). This project unpacks their `.ts` modules into
`wwwroot/Scripts/WebSharper`, and `check.mjs` type-checks them with `tsc`, using the settings in `tsconfig.json`
(TypeScript's defaults, not yet `strict`).

```powershell
dotnet build WebSharper.UI.sln -c Release
cd WebSharper.UI.TypeScript.Tests
npm install
node check.mjs          # number of errors per file, fails if there are any
node check.mjs --list   # also prints every error
```

The Bundle tests (`WebSharper.UI.Tests`, `WebSharper.UI.Templating.Tests`, `WebSharper.UI.CSharp.Tests`) are not
referenced: the modules of a bundle project are laid out for its own bundle, not for unpacking in another project
(`WebSharper.UI.CSharp.Tests` is still unpacked, as `WebSharper.UI.Routing.Tests` references it, and `tsconfig.json`
leaves it out). They write their whole bundle as one `.ts` file next to the `.js` in `wwwroot/Content`, which `check.mjs`
type-checks too, with `tsconfig.bundle.json`.
