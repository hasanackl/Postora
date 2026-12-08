const TURKISH_SUFFIXES: Record<string, string> = {
  a: 'ın',
  ı: 'ın',
  e: 'in',
  i: 'in',
  o: 'un',
  u: 'un',
  ö: 'ün',
  ü: 'ün',
}

export function toPossessive(fullName: string, language: string) {
  const firstName = fullName.split(' ')[0]

  if (language !== 'tr') {
    return `${firstName}'s`
  }

  const lower = firstName.toLocaleLowerCase('tr')
  const vowels = lower.match(/[aeıioöuü]/g) ?? ['e']
  const suffix = TURKISH_SUFFIXES[vowels[vowels.length - 1]]
  const endsWithVowel = /[aeıioöuü]$/.test(lower)

  return `${firstName}'${endsWithVowel ? 'n' : ''}${suffix}`
}
