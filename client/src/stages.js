// The five folders of the board. "id" is what MongoDB stores in "status".
// "tab" is how far the folder's tab is pushed to the right, like in a real file drawer.
export const STAGES = [
  { id: 'to-apply', name: 'To apply', color: '#f2d58c', tab: '0%', empty: 'Jobs you like but have not applied to yet.' },
  { id: 'applied', name: 'Applied', color: '#a3c9e8', tab: '12%', empty: 'Drag a job here once you have sent your CV.' },
  { id: 'interview', name: 'Interview', color: '#f3b199', tab: '24%', empty: 'They want to talk to you.' },
  { id: 'offer', name: 'Offer', color: '#a5d6ae', tab: '36%', empty: 'This is the folder we want to fill.' },
  { id: 'rejected', name: 'Rejected', color: '#c2c9d0', tab: '48%', empty: 'Everyone gets some. Keep them to see your progress.' },
]
