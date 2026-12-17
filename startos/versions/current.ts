// Copyleft 2026 StellarStoic
// SPDX-License-Identifier: AGPL-3.0-or-later

import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.7:1',
  releaseNotes: {
    en_US:
      'Transaction links open your Mempool service at an address your browser can reach.',
    es_ES:
      'Los enlaces de transacciones abren su servicio Mempool en una dirección a la que su navegador puede acceder.',
    de_DE:
      'Transaktionslinks öffnen Ihren Mempool-Dienst unter einer Adresse, die Ihr Browser erreichen kann.',
    pl_PL:
      'Linki do transakcji otwierają usługę Mempool pod adresem, do którego Twoja przeglądarka ma dostęp.',
    fr_FR:
      'Les liens de transaction ouvrent votre service Mempool à une adresse que votre navigateur peut atteindre.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
