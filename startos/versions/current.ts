import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.8.0:0',
  releaseNotes: {
    en_US: `Updates pogolo to v1.8.0: lower memory use, fixes for longpolling stalls, duplicate jobs after a found block, and several Stratum V2 bugs, and the current job's reward and transaction count in the API. A username that is only a Bitcoin address works again. The target share interval can now be set up to 65535 seconds.

Bitcoin's RPC credential is read from its public volume; update Bitcoin first if it is older.

[Upstream changes](https://github.com/0xf0xx0/pogolo/compare/v1.1.7...v1.8.0)`,
    es_ES: `Actualiza pogolo a v1.8.0: menor uso de memoria, correcciones de bloqueos de longpolling, de trabajos duplicados tras encontrar un bloque y de varios errores de Stratum V2, y la recompensa y el número de transacciones del trabajo actual en la API. Un nombre de usuario que es solo una dirección Bitcoin vuelve a funcionar. El intervalo de share objetivo ahora puede ser de hasta 65535 segundos.

La credencial RPC de Bitcoin se lee desde su volumen público; actualice Bitcoin primero si es más antiguo.

[Cambios de upstream](https://github.com/0xf0xx0/pogolo/compare/v1.1.7...v1.8.0)`,
    de_DE: `Aktualisiert pogolo auf v1.8.0: geringerer Speicherverbrauch, Korrekturen für hängendes Longpolling, doppelte Jobs nach einem gefundenen Block und mehrere Stratum-V2-Fehler sowie Belohnung und Transaktionsanzahl des aktuellen Jobs in der API. Ein Benutzername, der nur aus einer Bitcoin-Adresse besteht, funktioniert wieder. Das Ziel-Share-Intervall kann jetzt bis zu 65535 Sekunden betragen.

Die RPC-Zugangsdaten von Bitcoin werden aus dessen öffentlichem Volume gelesen; aktualisieren Sie Bitcoin zuerst, falls es älter ist.

[Upstream-Änderungen](https://github.com/0xf0xx0/pogolo/compare/v1.1.7...v1.8.0)`,
    pl_PL: `Aktualizuje pogolo do v1.8.0: mniejsze zużycie pamięci, poprawki zawieszania longpollingu, zduplikowanych zadań po znalezieniu bloku i kilku błędów Stratum V2 oraz nagroda i liczba transakcji bieżącego zadania w API. Nazwa użytkownika będąca samym adresem Bitcoin znów działa. Interwał docelowych share można teraz ustawić do 65535 sekund.

Dane uwierzytelniające RPC Bitcoina są odczytywane z jego publicznego woluminu; jeśli Bitcoin jest starszy, najpierw go zaktualizuj.

[Zmiany upstream](https://github.com/0xf0xx0/pogolo/compare/v1.1.7...v1.8.0)`,
    fr_FR: `Met à jour pogolo vers v1.8.0 : utilisation mémoire réduite, corrections des blocages du longpolling, des tâches en double après un bloc trouvé et de plusieurs bugs Stratum V2, ainsi que la récompense et le nombre de transactions de la tâche en cours dans l'API. Un nom d'utilisateur composé uniquement d'une adresse Bitcoin fonctionne de nouveau. L'intervalle de share cible peut désormais aller jusqu'à 65535 secondes.

L'identifiant RPC de Bitcoin est lu depuis son volume public ; mettez d'abord Bitcoin à jour s'il est plus ancien.

[Modifications upstream](https://github.com/0xf0xx0/pogolo/compare/v1.1.7...v1.8.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
