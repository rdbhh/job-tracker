import { t } from './i18n'

// "side" is the phone's colours: text, folder, paper and label.
// The five folders of the board. "id" is what MongoDB stores in "status".
// "name" and "empty" follow the language you picked (added below). "id" never changes.
// "tab" is how far the folder's tab is pushed to the right, like in a real file drawer.
export const STAGES = [
  { id: 'to-apply', color: '#f2d58c', tab: '0%', side: { '--c': '#c4a768', '--d': '#3a301b', '--p': '#4b4029', '--l': '#b0965f' } },
  { id: 'applied', color: '#a3c9e8', tab: '12%', side: { '--c': '#8aa7c3', '--d': '#22313e', '--p': '#314352', '--l': '#7893ad' } },
  { id: 'interview', color: '#f3b199', tab: '24%', side: { '--c': '#cf9682', '--d': '#40281f', '--p': '#53382e', '--l': '#b37a67' } },
  { id: 'offer', color: '#a5d6ae', tab: '36%', side: { '--c': '#86ab8e', '--d': '#22382a', '--p': '#324a3a', '--l': '#789a80' } },
  { id: 'rejected', color: '#c2c9d0', tab: '48%', side: { '--c': '#a9a7a1', '--d': '#2c2d2e', '--p': '#3d3e3f', '--l': '#8f8d88' } },
]

for (const stage of STAGES) {
  Object.defineProperties(stage, {
    name: { get: () => t(`stage.${stage.id}`) },
    empty: { get: () => t(`empty.${stage.id}`) },
  })
}
