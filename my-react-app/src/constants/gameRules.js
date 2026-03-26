// Each mode must sum exactly to 1.00
export const PROBABILITIES = {
  aggressive: [
    { outcome: 'W', label: 'Wicket', prob: 0.40, color: '#e74c3c' }, // 40% Red
    { outcome: 0, label: '0', prob: 0.10, color: '#95a5a6' },        // 10% Grey
    { outcome: 1, label: '1', prob: 0.10, color: '#3498db' },        // 10% Blue
    { outcome: 2, label: '2', prob: 0.10, color: '#2ecc71' },        // 10% Green
    { outcome: 3, label: '3', prob: 0.05, color: '#f1c40f' },        // 5% Yellow
    { outcome: 4, label: '4', prob: 0.10, color: '#e67e22' },        // 10% Orange
    { outcome: 6, label: '6', prob: 0.15, color: '#8e44ad' }         // 15% Purple
  ],
  defensive: [
    { outcome: 'W', label: 'Wicket', prob: 0.10, color: '#e74c3c' }, // 10% Red
    { outcome: 0, label: '0', prob: 0.30, color: '#95a5a6' },        // 30% Grey
    { outcome: 1, label: '1', prob: 0.35, color: '#3498db' },        // 35% Blue
    { outcome: 2, label: '2', prob: 0.15, color: '#2ecc71' },        // 15% Green
    { outcome: 3, label: '3', prob: 0.05, color: '#f1c40f' },        // 5% Yellow
    { outcome: 4, label: '4', prob: 0.04, color: '#e67e22' },        // 4% Orange
    { outcome: 6, label: '6', prob: 0.01, color: '#8e44ad' }         // 1% Purple
  ]
};

export const MATCH_RULES = {
  totalOvers: 2,
  ballsPerOver: 6,
  totalWickets: 2
};