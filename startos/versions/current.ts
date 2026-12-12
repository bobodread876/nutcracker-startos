import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.22.1:11',
  releaseNotes: {
    en_US:
      'If a deposit loses a confirmation, the mint can still sweep other confirmed deposits. Batches that hit the fee limit are reconsidered. After a restart, deposits keep the minimum that applied when they confirmed.',
    es_ES:
      'Si un depósito pierde una confirmación, la casa de moneda puede seguir agrupando otros depósitos confirmados. Vuelve a evaluar los lotes que alcanzan el límite de comisiones. Tras un reinicio, cada depósito conserva el mínimo vigente cuando se confirmó.',
    de_DE:
      'Verliert eine Einzahlung eine Bestätigung, kann die Mint andere bestätigte Einzahlungen weiterhin bündeln. Sie prüft Gruppen erneut, die das Gebührenlimit erreicht haben. Nach einem Neustart gilt für jede Einzahlung weiterhin der Mindestbetrag zum Zeitpunkt ihrer Bestätigung.',
    pl_PL:
      'Jeśli wpłata straci potwierdzenie, mennica nadal może przesyłać inne potwierdzone wpłaty. Ponownie sprawdza partie, które osiągnęły limit opłat. Po ponownym uruchomieniu dla każdej wpłaty obowiązuje minimum z chwili jej potwierdzenia.',
    fr_FR:
      'Si un dépôt perd une confirmation, les autres dépôts confirmés peuvent toujours être regroupés. Les lots qui atteignent le plafond de frais sont réévalués. Après un redémarrage, chaque dépôt conserve le minimum en vigueur lors de sa confirmation.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
