import type { ThresholdBand } from './bandRanges';

/** Phân hạng độ tin cậy tổng thể của hồ sơ đánh giá. Màu lấy từ F88 DS - OLD / Backup. */
export const CONFIDENCE_BANDS: readonly ThresholdBand[] = [
  { label: 'Thấp', from: 0, color: '#e7000b' }, // Danger/600
  { label: 'Trung bình', from: 50, color: '#d08700' }, // Warning/600
  { label: 'Cao', from: 80, color: '#00a63e' }, // Success/600
];
