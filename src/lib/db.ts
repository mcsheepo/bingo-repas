import type { Data } from './types'

const NAME = 'bingo-repas'

let opening: Promise<IDBDatabase> | undefined

function open() {
  opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(NAME, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('state')
      request.result.createObjectStore('photos')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  return opening
}

async function run<T>(
  store: 'state' | 'photos',
  mode: IDBTransactionMode,
  action: (target: IDBObjectStore) => IDBRequest<T>,
) {
  const db = await open()
  return new Promise<T>((resolve, reject) => {
    const transaction = db.transaction(store, mode)
    const request = action(transaction.objectStore(store))
    transaction.oncomplete = () => resolve(request.result)
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error)
  })
}

export const readData = () => run<Data | undefined>('state', 'readonly', (s) => s.get('main'))

export const writeData = (data: Data) => run('state', 'readwrite', (s) => s.put(data, 'main'))

export const readPhotoIds = () => run('photos', 'readonly', (s) => s.getAllKeys())

export const readPhoto = (id: string) => run<string>('photos', 'readonly', (s) => s.get(id))

export const writePhoto = (id: string, url: string) => run('photos', 'readwrite', (s) => s.put(url, id))

export const removePhoto = (id: string) => run('photos', 'readwrite', (s) => s.delete(id))
