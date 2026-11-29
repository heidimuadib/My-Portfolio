import ts from 'typescript'
import { readFileSync, writeFileSync } from 'node:fs'
const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed })
for (const name of ['Portfolio', 'ProjectVisual']) {
  const path = new URL(`../src/features/portfolio/${name}.tsx`, import.meta.url)
  const text = readFileSync(path, 'utf8').replaceAll('><', '>\n<')
  const source = ts.createSourceFile(`${name}.tsx`, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const printed = printer.printFile(source)
  const filename = `${name}.tsx`
  const host = {
    getScriptFileNames: () => [filename], getScriptVersion: () => '0',
    getScriptSnapshot: file => file === filename ? ts.ScriptSnapshot.fromString(printed) : undefined,
    getCurrentDirectory: () => '.', getCompilationSettings: () => ({ jsx: ts.JsxEmit.Preserve }),
    getDefaultLibFileName: () => 'lib.d.ts', fileExists: () => true, readFile: () => undefined,
  }
  const service = ts.createLanguageService(host)
  const edits = service.getFormattingEditsForDocument(filename, { ...ts.getDefaultFormatCodeSettings(), indentSize: 2, tabSize: 2, convertTabsToSpaces: true, newLineCharacter: '\n', indentStyle: ts.IndentStyle.Smart, insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: false })
  let formatted = printed
  for (const edit of edits.sort((a, b) => b.span.start - a.span.start)) formatted = formatted.slice(0, edit.span.start) + edit.newText + formatted.slice(edit.span.start + edit.span.length)
  writeFileSync(path, formatted)
}
console.log('Formatted portfolio components with the existing TypeScript printer.')
