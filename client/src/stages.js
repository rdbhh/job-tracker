import { t } from './i18n'

// "color" is the wide board's folder, "folder" the phone's brighter one.
// The five folders of the board. "id" is what MongoDB stores in "status".
// "name" and "empty" follow the language you picked (added below). "id" never changes.
// "tab" is how far the folder's tab is pushed to the right, like in a real file drawer.
export const STAGES = [
  { id: 'to-apply', color: '#f2d58c', tab: '0%', folder: '#f6c445' },
  { id: 'applied', color: '#a3c9e8', tab: '12%', folder: '#86bdf2' },
  { id: 'interview', color: '#f3b199', tab: '24%', folder: '#f7936c' },
  { id: 'offer', color: '#a5d6ae', tab: '36%', folder: '#93d9a4' },
  { id: 'rejected', color: '#c2c9d0', tab: '48%', folder: '#cfccc4' },
]

for (const stage of STAGES) {
  Object.defineProperties(stage, {
    name: { get: () => t(`stage.${stage.id}`) },
    empty: { get: () => t(`empty.${stage.id}`) },
  })
}
