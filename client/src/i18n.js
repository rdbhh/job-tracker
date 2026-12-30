// All the text Dossier writes, in three languages, and the language you picked.
// What you type in a job is never translated.
import { Preferences } from '@capacitor/preferences'

export const LANGUAGES = [
  { id: 'en', short: 'EN', name: 'English', locale: 'en-GB' },
  { id: 'fr', short: 'FR', name: 'Français', locale: 'fr-FR' },
  // "MA" gives the Moroccan month names, and "nu-latn" keeps the digits 0-9.
  { id: 'ar', short: 'ع', name: 'العربية', locale: 'ar-MA-u-nu-latn' },
]

// Each line is [English, French, Arabic]. An object gives the plural forms, picked by the number {n}.
export const TEXT = {
  pageTitle: ['Dossier, job application tracker', 'Dossier, suivi de candidatures', 'Dossier، متابعة طلبات العمل'],
  language: ['Language', 'Langue', 'اللغة'],

  // ---- Stages ----
  'stage.to-apply': ['To apply', 'À postuler', 'للتقديم'],
  'stage.applied': ['Applied', 'Postulé', 'تم التقديم'],
  'stage.interview': ['Interview', 'Entretien', 'مقابلة'],
  'stage.offer': ['Offer', 'Offre', 'عرض عمل'],
  'stage.rejected': ['Rejected', 'Refusé', 'مرفوض'],
  'empty.to-apply': ['Jobs you like but have not applied to yet.', 'Les postes qui vous plaisent, sans candidature pour l’instant.', 'وظائف أعجبتك ولم تتقدم إليها بعد.'],
  'empty.applied': ['Drag a job here once you have sent your CV.', 'Glissez un poste ici une fois votre CV envoyé.', 'اسحب وظيفة إلى هنا بعد إرسال سيرتك الذاتية.'],
  'empty.interview': ['They want to talk to you.', 'On souhaite vous rencontrer.', 'يريدون التحدث معك.'],
  'empty.offer': ['This is the folder we want to fill.', 'C’est le dossier qu’on veut remplir.', 'هذا هو الملف الذي نريد ملأه.'],
  'empty.rejected': ['Everyone gets some. Keep them to see your progress.', 'Tout le monde en reçoit. Gardez-les pour voir vos progrès.', 'الرفض يحدث للجميع. احتفظ بها لترى تقدمك.'],
  emptyAppliedPhone: ['Move a job here once you have sent your CV.', 'Déplacez un poste ici une fois votre CV envoyé.', 'انقل وظيفة إلى هنا بعد إرسال سيرتك الذاتية.'],
  emptySearch: ['Nothing here for this search.', 'Rien ici pour cette recherche.', 'لا شيء هنا لهذا البحث.'],
  stages: ['Stages', 'Étapes', 'المراحل'],

  // ---- Header ----
  summaryEmpty: ['Add the first job you want to apply to.', 'Ajoutez le premier poste qui vous intéresse.', 'أضف أول وظيفة تريد التقدم إليها.'],
  waiting: [
    { one: '{n} application waiting for an answer', other: '{n} applications waiting for an answer' },
    { one: '{n} candidature en attente de réponse', other: '{n} candidatures en attente de réponse' },
    { zero: 'لا توجد طلبات تنتظر الرد', one: 'طلب واحد ينتظر الرد', two: 'طلبان ينتظران الرد', few: '{n} طلبات تنتظر الرد', many: '{n} طلبًا ينتظر الرد', other: '{n} طلب ينتظر الرد' },
  ],
  interviews: [
    { one: '{n} interview', other: '{n} interviews' },
    { one: '{n} entretien', other: '{n} entretiens' },
    { one: 'مقابلة واحدة', two: 'مقابلتان', few: '{n} مقابلات', many: '{n} مقابلة', other: '{n} مقابلة' },
  ],
  offers: [
    { one: '{n} offer', other: '{n} offers' },
    { one: '{n} offre', other: '{n} offres' },
    { one: 'عرض واحد', two: 'عرضان', few: '{n} عروض', many: '{n} عرضًا', other: '{n} عرض' },
  ],
  listComma: [', ', ', ', '، '],
  toFollowUp: [
    { other: '{n} to follow up' },
    { other: '{n} à relancer' },
    { one: 'متابعة واحدة', two: 'متابعتان', few: '{n} متابعات', many: '{n} متابعة', other: '{n} متابعة' },
  ],
  showAll: ['Show all jobs', 'Tout afficher', 'عرض الكل'],
  searchLabel: ['Search jobs', 'Rechercher un poste', 'البحث في الوظائف'],
  searchHint: ['Company, job or city', 'Entreprise, poste, ville', 'الشركة أو الوظيفة أو المدينة'],
  addJob: ['Add a job', 'Ajouter un poste', 'إضافة وظيفة'],

  // ---- Cards ----
  applyingIn: [
    { one: 'Applying in {n} day', other: 'Applying in {n} days' },
    { one: 'Candidature dans {n} jour', other: 'Candidature dans {n} jours' },
    { one: 'التقديم بعد يوم واحد', two: 'التقديم بعد يومين', few: 'التقديم بعد {n} أيام', many: 'التقديم بعد {n} يومًا', other: 'التقديم بعد {n} يوم' },
  ],
  appliedToday: ['Applied today', 'Postulé aujourd’hui', 'تم التقديم اليوم'],
  appliedYesterday: ['Applied yesterday', 'Postulé hier', 'تم التقديم أمس'],
  appliedAgo: [
    { other: 'Applied {n} days ago' },
    { one: 'Postulé il y a {n} jour', other: 'Postulé il y a {n} jours' },
    { two: 'تم التقديم منذ يومين', few: 'تم التقديم منذ {n} أيام', many: 'تم التقديم منذ {n} يومًا', other: 'تم التقديم منذ {n} يوم' },
  ],
  firstSeen: ['First seen {date}', 'Repéré le {date}', 'شوهدت أول مرة في {date}'],
  followUp: ['Send a follow-up', 'Relancer l’entreprise', 'أرسل رسالة متابعة'],
  moveLabel: ['Move {company} to another stage', 'Déplacer {company} vers une autre étape', 'نقل {company} إلى مرحلة أخرى'],
  moveTo: ['Move to…', 'Déplacer vers…', 'نقل إلى…'],

  // ---- Form ----
  addTitle: ['Add a job', 'Ajouter un poste', 'إضافة وظيفة'],
  editTitle: ['Edit job', 'Modifier le poste', 'تعديل الوظيفة'],
  company: ['Company', 'Entreprise', 'الشركة'],
  role: ['Job title', 'Intitulé du poste', 'المسمى الوظيفي'],
  stage: ['Stage', 'Étape', 'المرحلة'],
  moreDetails: ['More details', 'Plus de détails', 'تفاصيل أكثر'],
  fewerDetails: ['Fewer details', 'Moins de détails', 'تفاصيل أقل'],
  city: ['City', 'Ville', 'المدينة'],
  appliedOn: ['Applied on', 'Date de candidature', 'تاريخ التقديم'],
  link: ['Link to the job', 'Lien vers l’annonce', 'رابط الإعلان'],
  notes: ['Notes', 'Notes', 'ملاحظات'],
  openLink: ['Open the job page', 'Ouvrir l’annonce', 'فتح صفحة الإعلان'],
  confirmDelete: ['Delete this job for good?', 'Supprimer définitivement ce poste\u202f?', 'هل تريد حذف هذه الوظيفة نهائيًا؟'],
  keepIt: ['Keep it', 'Le garder', 'الاحتفاظ بها'],
  deleteJob: ['Delete job', 'Supprimer', 'حذف الوظيفة'],
  cancel: ['Cancel', 'Annuler', 'إلغاء'],
  saveNew: ['Add job', 'Ajouter', 'إضافة'],
  saveChanges: ['Save changes', 'Enregistrer', 'حفظ التغييرات'],

  // ---- Backup ----
  saveBackup: ['Save backup', 'Sauvegarder', 'حفظ نسخة'],
  loadBackup: ['Load backup', 'Restaurer', 'استعادة نسخة'],
  replaceQuestion: [
    'Replace the {here} here with the {there} in this backup?',
    'Ici\u00a0: {here}. Dans la sauvegarde\u00a0: {there}. Remplacer la liste actuelle\u202f?',
    'لديك هنا {here}، وفي النسخة الاحتياطية {there}. هل تريد استبدال القائمة الحالية؟',
  ],
  jobCount: [
    { one: '{n} job', other: '{n} jobs' },
    { one: '{n} poste', other: '{n} postes' },
    { zero: '{n} وظيفة', one: 'وظيفة واحدة', two: 'وظيفتان', few: '{n} وظائف', many: '{n} وظيفة', other: '{n} وظيفة' },
  ],
  keepMine: ['Keep what I have', 'Garder ma liste', 'الإبقاء على قائمتي'],
  replace: ['Replace', 'Remplacer', 'استبدال'],
  shareTitle: ['Dossier backup', 'Sauvegarde Dossier', 'نسخة Dossier الاحتياطية'],

  // ---- Messages ----
  loading: ['Loading your jobs…', 'Chargement de vos postes…', 'جارٍ تحميل وظائفك…'],
  noMatch: ['No job matches “{search}”.', 'Aucun poste ne correspond à «\u00a0{search}\u00a0».', 'لا توجد وظيفة تطابق «{search}».'],
  reload: ['Reload jobs', 'Recharger', 'إعادة التحميل'],
  notMoved: ['{company} was not moved. {why}', '{company} n’a pas été déplacé. {why}', 'لم يتم نقل {company}. {why}'],
  readFailed: ['Could not read the jobs saved on this device.', 'Impossible de lire les postes enregistrés sur cet appareil.', 'تعذرت قراءة الوظائف المحفوظة على هذا الجهاز.'],
  saveFailed: ['Could not save on this device.', 'Impossible d’enregistrer sur cet appareil.', 'تعذر الحفظ على هذا الجهاز.'],
  gone: ['This job no longer exists', 'Ce poste n’existe plus', 'هذه الوظيفة لم تعد موجودة'],
  checkFields: ['Check the highlighted fields', 'Vérifiez les champs signalés', 'راجع الحقول المحددة'],
  tooLong: [
    { other: 'Use {n} characters or fewer' },
    { other: '{n} caractères maximum' },
    { few: '{n} أحرف كحد أقصى', many: '{n} حرفًا كحد أقصى', other: '{n} حرف كحد أقصى' },
  ],
  needCompany: ['Enter the company name', 'Indiquez le nom de l’entreprise', 'أدخل اسم الشركة'],
  needRole: ['Enter the job title', 'Indiquez l’intitulé du poste', 'أدخل المسمى الوظيفي'],
  badLink: ['The link must start with http:// or https://', 'Le lien doit commencer par http:// ou https://', 'يجب أن يبدأ الرابط بـ http:// أو https://'],
  badStage: ['Unknown stage', 'Étape inconnue', 'مرحلة غير معروفة'],
  badDate: ['This value is not valid', 'Cette valeur n’est pas valide', 'هذه القيمة غير صالحة'],
  notBackup: ['This file is not a Dossier backup.', 'Ce fichier n’est pas une sauvegarde Dossier.', 'هذا الملف ليس نسخة احتياطية من Dossier.'],
  badBackupJob: ['This backup has a job that cannot be read: {company}.', 'Cette sauvegarde contient un poste illisible\u00a0: {company}.', 'في هذه النسخة وظيفة تتعذر قراءتها: {company}.'],
  noCompany: ['no company name', 'entreprise sans nom', 'بدون اسم شركة'],
  shareFailed: ['Could not share the backup file.', 'Impossible de partager le fichier de sauvegarde.', 'تعذرت مشاركة ملف النسخة الاحتياطية.'],
  notificationsOff: [
    'Notifications are off, so Dossier cannot remind you to follow up.',
    'Les notifications sont désactivées\u00a0: Dossier ne peut pas vous rappeler de relancer.',
    'الإشعارات متوقفة، لذلك لا يمكن لـ Dossier تذكيرك بالمتابعة.',
  ],
  remindersFailed: ['Could not set the follow-up reminders.', 'Impossible de programmer les rappels de relance.', 'تعذر ضبط تذكيرات المتابعة.'],
  reminderTitle: ['Send a follow-up', 'Pensez à relancer', 'أرسل رسالة متابعة'],
  reminderBody: ['{company}, {role}: no answer yet.', '{company}, {role}\u00a0: pas encore de réponse.', '{company}، {role}: لا رد بعد.'],

  // ---- Drag and drop, read aloud by screen readers ----
  dragHelp: ['Drag a card onto another folder, or open it to change its stage.', 'Glissez une fiche vers un autre dossier, ou ouvrez-la pour changer son étape.', 'اسحب البطاقة إلى ملف آخر، أو افتحها لتغيير مرحلتها.'],
  dragStart: ['Picked up {company}.', '{company} sélectionné.', 'تم التقاط {company}.'],
  dragOver: ['{company} is over {stage}.', '{company} est au-dessus de {stage}.', '{company} فوق {stage}.'],
  dragEnd: ['{company} was dropped in {stage}.', '{company} déposé dans {stage}.', 'تم إفلات {company} في {stage}.'],
  dragCancel: ['{company} was put back.', '{company} remis à sa place.', 'أعيد {company} إلى مكانه.'],
}

// What you typed, kept in its own reading direction inside an Arabic sentence (or the reverse).
const TYPED = ['company', 'role', 'search']
const RTL_LETTERS = /[\u0590-\u08ff]/
const isolate = (value) => `\u2068${value}\u2069`

let current = 'en'

export const language = () => current
export const locale = () => LANGUAGES.find((l) => l.id === current).locale

export function t(key, values = {}, lang = current) {
  let text = TEXT[key][LANGUAGES.findIndex((l) => l.id === lang)]
  if (typeof text === 'object') text = text[new Intl.PluralRules(lang).select(values.n)] ?? text.other
  return text.replace(/\{(\w+)\}/g, (_, name) => {
    const value = String(values[name])
    return TYPED.includes(name) && (lang === 'ar' || RTL_LETTERS.test(value)) ? isolate(value) : value
  })
}

// An error whose message follows the language, even if you switch while it is on screen.
export class Problem extends Error {
  constructor(key, values) {
    super()
    this.key = key
    this.values = values
  }

  get message() {
    const why = this.values?.why
    return t(this.key, why ? { ...this.values, why: why.message } : this.values)
  }
}

function apply(lang) {
  current = lang
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = t('pageTitle')
}

// The choice is kept on the device, apart from the jobs, so backups do not change.
export async function loadLanguage() {
  let saved
  try {
    saved = (await Preferences.get({ key: 'language' })).value
  } catch {
    // Not readable: English.
  }
  apply(LANGUAGES.some((l) => l.id === saved) ? saved : 'en')
  return current
}

export function setLanguage(lang) {
  apply(lang)
  Preferences.set({ key: 'language', value: lang }).catch(() => {})
}
