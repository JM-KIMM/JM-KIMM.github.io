// Keep middle dots with the preceding term and quantities with their units.
export function projectText(value: string) {
  return value
    .replace(/ *· */g, match => match.startsWith(' ') ? '\u00a0· ' : '\u2060·')
    .replace(/(\d) (초|분|시간|건|개|팀|명|배|위|GB|MB|cm|mm|ms)(?=\s|$|[.,)])/g, '$1\u00a0$2')
}
