/**
 * Import and Export utility routines for JSON and CSV file processing.
 */

/**
 * Triggers a web browser download for text/file content
 */
export function downloadFile(content: string, fileName: string, contentType: string = 'text/plain') {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export object data as formatted JSON file
 */
export function exportToJSON<T>(data: T, filename: string = 'crm-data-export.json') {
  const jsonString = JSON.stringify(data, null, 2);
  downloadFile(jsonString, filename, 'application/json');
}

/**
 * Convert array of objects to CSV format string
 */
export function convertToCSV<T extends Record<string, any>>(
  data: T[],
  columnKeys?: string[],
  headers?: string[]
): string {
  if (!data || data.length === 0) return '';

  const keys = columnKeys || Object.keys(data[0]);
  const headerRow = (headers || keys).map(h => `"${String(h).replace(/"/g, '""')}"`).join(',');

  const rows = data.map(item => {
    return keys
      .map(key => {
        let val = item[key];
        if (val === null || val === undefined) {
          val = '';
        } else if (typeof val === 'object') {
          val = JSON.stringify(val);
        }
        val = String(val).replace(/"/g, '""');
        return `"${val}"`;
      })
      .join(',');
  });

  return [headerRow, ...rows].join('\r\n');
}

/**
 * Export array data as downloadable CSV file
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.csv',
  columnKeys?: string[],
  headers?: string[]
) {
  const csvContent = convertToCSV(data, columnKeys, headers);
  downloadFile(csvContent, filename, 'text/csv;charset=utf-8;');
}

/**
 * Simple CSV parser function to parse imported text files into objects
 */
export function parseCSV(csvText: string): Array<Record<string, string>> {
  const lines = csvText.split(/\r\n|\n/).filter(line => line.trim().length > 0);
  if (lines.length === 0) return [];

  const parseRow = (text: string): string[] => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (char === '"') {
        if (inQuotes && text[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    return values;
  };

  const headers = parseRow(lines[0]);
  const results: Array<Record<string, string>> = [];

  for (let i = 1; i < lines.length; i++) {
    const row = parseRow(lines[i]);
    const obj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      obj[header] = row[idx] || '';
    });
    results.push(obj);
  }

  return results;
}
