export default function Disclaimer({ variant = 'page' }) {
  return (
    <div className={`disclaimer disclaimer--${variant}`}>
      <p>
        <strong>免责声明：</strong>本工具仅用于噪声类型初步判断，不能替代专业检测报告，
        也不能作为是否超标的判断依据。所有建议仅供参考，不构成专业工程方案。
      </p>
    </div>
  )
}
