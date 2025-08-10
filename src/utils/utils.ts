export const url_slug = (word: string): string => {
    const map = new Map<string, string>([
        ["Ё", "YO"], ["Й", "I"], ["Ц", "TS"], ["У", "U"], ["К", "K"], ["Е", "E"], ["Н", "N"], ["Г", "G"], ["Ш", "SH"], ["Щ", "SCH"], ["З", "Z"], ["Х", "H"], ["Ъ", "'"],
        ["ё", "yo"], ["й", "i"], ["ц", "ts"], ["у", "u"], ["к", "k"], ["е", "e"], ["н", "n"], ["г", "g"], ["ш", "sh"], ["щ", "sch"], ["з", "z"], ["х", "h"], ["ъ", "'"],
        ["Ф", "F"], ["Ы", "I"], ["В", "V"], ["А", "a"], ["П", "P"], ["Р", "R"], ["О", "O"], ["Л", "L"], ["Д", "D"], ["Ж", "ZH"], ["Э", "E"],
        ["ф", "f"], ["ы", "i"], ["в", "v"], ["а", "a"], ["п", "p"], ["р", "r"], ["о", "o"], ["л", "l"], ["д", "d"], ["ж", "zh"], ["э", "e"],
        ["Я", "Ya"], ["Ч", "CH"], ["С", "S"], ["М", "M"], ["И", "I"], ["Т", "T"], ["Ь", "'"], ["Б", "B"], ["Ю", "YU"],
        ["я", "ya"], ["ч", "ch"], ["с", "s"], ["м", "m"], ["и", "i"], ["т", "t"], ["ь", "'"], ["б", "b"], ["ю", "yu"]
    ]);

    return [...word]
        .map(char => map.get(char) ?? char)
        .join('')
        .toLowerCase()
        .normalize("NFKD")                 // Убирает диакритические знаки
        .replace(/[^\w\s-]/g, '')          // Удаляет лишние символы
        .trim()
        .replace(/\s+/g, '-')              // Пробелы → дефисы
        .replace(/-+/g, '-');              // Убирает повторные дефисы
};


export const generateRecursiveIncludeQuery = <
  T extends {
    [key: string]: {
      include: any;
    };
  }
>(baseQuery: T, levels: number) => {
  const result = JSON.parse(JSON.stringify(baseQuery)) as T;
  const baseKey = Object.keys(baseQuery)[0];

  let pointer = result;

  for (let i = 1; i < levels; i++) {
    pointer[baseKey].include = JSON.parse(
      JSON.stringify({
        ...baseQuery[baseKey].include,
        ...baseQuery,
      })
    );
    pointer = pointer[baseKey].include;
  }

  return result;
}
