// Saves the list of jobs as a file.
import { Capacitor } from '@capacitor/core'
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { Problem, t } from './i18n'

export async function saveBackup(jobs) {
  const now = new Date()
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
  const name = `dossier-backup-${day}.json`
  const text = JSON.stringify({ app: 'dossier', version: 1, savedAt: now.toISOString(), jobs }, null, 2)

  // In a browser: a normal download.
  if (!Capacitor.isNativePlatform()) {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
    link.download = name
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    return
  }

  // On the phone: write the file, then open the share sheet so you pick where it goes (Drive, for example).
  const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 })
  try {
    await Share.share({ title: t('shareTitle'), files: [uri] })
  } catch (e) {
    if (!/cancel/i.test(e?.message)) throw new Problem('shareFailed')
  }
}
