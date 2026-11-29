import { writeFile } from 'node:fs/promises'

const API_URL = 'https://api.turkiyeapi.dev/v1/provinces?fields=id,name,districts'
const OUTPUT = new URL('../src/data/locations.json', import.meta.url)

const response = await fetch(API_URL)

if (!response.ok) {
  throw new Error(`TürkiyeAPI hatası: ${response.status}`)
}

const { data } = await response.json()

function byName(a, b) {
  return a.name.localeCompare(b.name, 'tr')
}

const cities = data
  .map((province) => ({ id: province.id, name: province.name }))
  .sort(byName)

const districts = data
  .flatMap((province) =>
    province.districts.map((district) => ({
      id: district.id,
      cityId: province.id,
      name: district.name,
    })),
  )
  .sort(byName)

await writeFile(OUTPUT, JSON.stringify({ cities, districts }, null, 2) + '\n')

console.log(`${cities.length} il ve ${districts.length} ilçe yazıldı.`)