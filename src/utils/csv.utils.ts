export function convertToCsv<T extends object>(
  items: T[],
  columns: (keyof T & string)[],
): string {
  const header: string = columns.join(';');

  const lines: string[] = items.map((item) =>
    columns.map((column) => String(item[column])).join(';'),
  );

  return [header, ...lines].join('\n');
}
