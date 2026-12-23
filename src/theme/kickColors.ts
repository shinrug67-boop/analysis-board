/**
 * キッキングチャートでのキック種別（ActionTypeName）ごとの色分け。ユーザー指定の色相をベースに、
 * 淡い緑のフィールドの上で目立つよう濃い色にしている（背景とのコントラスト比 おおむね2〜4）。
 */
export const KICK_TYPE_COLORS: Record<string, string> = {
  Territorial: '#986600', // 濃い黄土色
  'Touch Kick': '#ffffff', // 白
  'Cross Pitch': '#b8460f', // 濃いオレンジ
  Box: '#a8336a', // 濃いピンク
  Bomb: '#2f7d12', // 濃い緑（淡い緑の背景より十分暗くして区別）
  Low: '#086f94', // 濃い水色
  Chip: '#6a2fa6', // 濃い紫
}

const FALLBACK_COLOR = '#898781'

export function getKickTypeColor(kickType: string): string {
  return KICK_TYPE_COLORS[kickType] ?? FALLBACK_COLOR
}

/** 一覧表示（凡例・内訳テーブル）用に固定順で並べたキック種別一覧。 */
export const KICK_TYPE_ORDER = ['Touch Kick', 'Territorial', 'Box', 'Low', 'Chip', 'Bomb', 'Cross Pitch']
