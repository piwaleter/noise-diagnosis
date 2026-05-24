import Disclaimer from '../components/Disclaimer.jsx'

export default function HomePage({ onStart }) {
  return (
    <div className="page page-home">
      <div className="home-hero">
        <div className="home-icon">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke="#2563eb" strokeWidth="2" fill="#eef2ff" />
            <path d="M16 20v8M12 22v4M20 18v12M24 16v16M28 14v20M32 18v12M36 22v4" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="home-title">AI 噪声初诊助手</h1>
        <p className="home-subtitle">
          描述你的噪声问题，1 分钟初步判断噪声类型，获取排查与改善建议。
        </p>
        <button className="btn btn-primary btn-lg" onClick={onStart}>
          开始判断
        </button>
      </div>
      <Disclaimer />
    </div>
  )
}
