import fs from 'fs';
import { SEEDED_TOOLS } from './src/data/toolfounderData';

const headers = [
  'ID',
  'Rank',
  'Name',
  'Category',
  'Provider',
  'Rating',
  'Saves',
  'Pricing Text',
  'Monthly Cost ($)',
  'Pricing Type',
  'Trending Score',
  'Context Window',
  'Has API',
  'Website URL',
  'Description'
];

const rows = SEEDED_TOOLS.map(t => [
  t.id,
  t.rank,
  `"${t.name.replace(/"/g, '""')}"`,
  `"${t.category}"`,
  `"${t.provider}"`,
  t.rating,
  t.saves,
  `"${t.pricingText}"`,
  t.monthlyCost,
  `"${t.pricingType}"`,
  t.trendingScore,
  `"${t.contextWindow || 'N/A'}"`,
  t.hasApi ? 'Yes' : 'No',
  `"${t.websiteUrl}"`,
  `"${t.description.replace(/"/g, '""')}"`
]);

const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
fs.writeFileSync('public/toolfounder-tools.csv', csvContent);
console.log('CSV generated successfully at public/toolfounder-tools.csv with', SEEDED_TOOLS.length, 'tools.');
