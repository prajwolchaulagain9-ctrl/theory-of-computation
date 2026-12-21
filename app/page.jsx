import { readFileSync } from 'node:fs'
import Script from 'next/script'
import Menu from './menu'

// Share the offline lesson engine and styling without a second copy of the course.
export default function Course() {
  const source = readFileSync('index.html', 'utf8')
  const css = source.split('<style>')[1].split('</style>')[0] + '\n' + readFileSync('course/study.css','utf8')
  const engine = [source.split('<script>')[1].split('</script>')[0],
    ...['topics','labs','study','workbook'].map(name => readFileSync('course/'+name+'.js','utf8'))
  ].join('\n;\n')
  return <>
    <style dangerouslySetInnerHTML={{__html: css}} />
    <aside id="nav" />
    <main>
      <header><Menu />Theory of Computation <span id="count" /></header>
      <div id="notice" />
      <article id="page" />
    </main>
    <Script id="state-shift" strategy="afterInteractive" dangerouslySetInnerHTML={{__html: engine}} />
  </>
}
