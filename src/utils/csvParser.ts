export interface Product {
  name: string;
  category: string;
  imageUrl: string;
  description: string;
}

export async function parseProductsCSV(): Promise<Product[]> {
  try {
    const response = await fetch('/src/data/pgdwooden_house DB Full - Sheet1 (1).csv');
    const text = await response.text();

    const lines = text.split(/\r?\n/);
    const products: Product[] = [];

    let i = 1;
    while (i < lines.length) {
      let currentLine = lines[i];
      if (!currentLine.trim()) {
        i++;
        continue;
      }

      const fields: string[] = [];
      let field = '';
      let inQuotes = false;

      for (let j = 0; j < currentLine.length; j++) {
        const char = currentLine[j];

        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          fields.push(field);
          field = '';
        } else {
          field += char;
        }
      }

      while (inQuotes && i + 1 < lines.length) {
        i++;
        currentLine = lines[i];
        field += '\n' + currentLine;

        for (let j = 0; j < currentLine.length; j++) {
          if (currentLine[j] === '"') {
            inQuotes = !inQuotes;
          }
        }
      }

      fields.push(field);

      if (fields.length >= 4) {
        const name = fields[0].trim();
        const category = fields[1].trim();
        const imageUrl = fields[2].trim();
        let description = fields[3].replace(/^"|"$/g, '').trim();

        if (name && category && imageUrl) {
          products.push({ name, category, imageUrl, description });
        }
      }

      i++;
    }

    return products;
  } catch (error) {
    console.error('Error parsing CSV:', error);
    return [];
  }
}
