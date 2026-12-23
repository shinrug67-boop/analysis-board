/**
 * キッキングチャートでのキック種別（ActionTypeName）ごとの色分け。別途作成しているキッキングマップ
 * （HTML版、Sportscode由来の種別名）と同じ配色にそろえている。対応: Tower→Bomb、Nose→Box、
 * Low & Chip→Low。ChipはOptaではLowと別種別のため、区別できるよう紫を残している。
 */
export const KICK_TYPE_COLORS: Record<string, string> = {
  Territorial: '#d7aa44', // 黄
  'Touch Kick': '#ffffff', // 白
  'Cross Pitch': '#c66f3a', // オレンジ
  Box: '#bd7092', // ピンク（HTML版のNose）
  Bomb: '#94d669', // 緑（HTML版のTower）
  Low: '#7fd1e7', // 水色（HTML版のLow & Chip）
  Chip: '#9a6cc2', // 紫（HTML版ではLowと同色だが、区別のため独自色）
}

const FALLBACK_COLOR = '#898781'

export function getKickTypeColor(kickType: string): string {
  return KICK_TYPE_COLORS[kickType] ?? FALLBACK_COLOR
}

/** 一覧表示（凡例・内訳テーブル）用に固定順で並べたキック種別一覧。 */
export const KICK_TYPE_ORDER = ['Touch Kick', 'Territorial', 'Box', 'Low', 'Chip', 'Bomb', 'Cross Pitch']
