/**
 * dataviz スキルの検証済みデフォルトパレット（ライトモード）。
 * チャートの配色・チャート周りの地色/罫線/文字色はすべてここから取る。
 * 将来ダークモード対応を追加する際は、ここに dark 版を足して切り替える。
 */
export const palette = {
  surface: '#fcfcfb',
  pagePlane: '#f9f9f7',
  textPrimary: '#0b0b0b',
  textSecondary: '#52514e',
  muted: '#898781',
  gridline: '#e1e0d9',
  baseline: '#c3c2b7',
  border: 'rgba(11,11,11,0.10)',
  // 固定順の categorical パレット。系列が増えても既存の色は動かさない。
  categorical: [
    '#2a78d6', // blue
    '#eb6834', // orange
    '#1baf7a', // aqua
    '#eda100', // yellow
    '#e87ba4', // magenta
    '#008300', // green
    '#4a3aa7', // violet
    '#e34948', // red
  ],
  // status色（良い/悪い/中立）。categoricalとは別枠で、勝敗など状態を表す場面でのみ使う。
  status: {
    good: '#0ca30c',
    critical: '#d03b3b',
    neutral: '#898781',
  },
  // ラグビーフィールド図（PitchChart）専用の配色。実物のピッチを模した表現のため、
  // 通常のチャート配色ルールとは別枠で扱う。
  // 別途作成しているキッキングマップ（HTML版）と同じ配色にそろえている。
  // grassStripe*は幅7mで交互に並べるモウィング（芝刈り）ストライプの2色。
  // インゴールはデッドボールライン側のinGoalDarkから芝の色へのグラデーション（不透明度85%）。
  pitch: {
    grassStripeLight: '#7aae73',
    grassStripeDark: '#6ca266',
    inGoalDark: '#3f7046',
    inGoalOpacity: 0.85,
    border: '#2c5a32',
    line: '#ffffff',
    lineOpacity: 0.95,
    lineDashedOpacity: 0.7,
  },
} as const

export const fontFamily = 'system-ui, -apple-system, "Segoe UI", sans-serif'
