// 기본 캐릭터(src/assets/character.svg)로 앱 아이콘을 만든다.
// 캐릭터를 바꾼 뒤 `npm run icons` 를 실행하면 아이콘도 함께 바뀐다.
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

const BG = '#FFEFCC' // tokens.css 의 --color-primary-soft
const character = readFileSync('src/assets/character.svg', 'utf8')
const inner = character.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

// 안드로이드는 아이콘을 원·둥근 사각형 등으로 잘라내므로,
// 캐릭터를 가운데 64% 크기로 넣어 잘리지 않게 한다.
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="${BG}"/>
  <g transform="translate(18 16) scale(0.64)">${inner}</g>
</svg>
`
writeFileSync('public/icons/icon.svg', icon)
for (const size of [192, 512]) {
  const png = new Resvg(icon, { fitTo: { mode: 'width', value: size } }).render().asPng()
  writeFileSync(`public/icons/icon-${size}.png`, png)
}
console.log('아이콘 생성 완료: public/icons/')
