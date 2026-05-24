import { useState } from 'react'
import { evaluateRules, diagnoseNoise } from '../data/rules.js'
import { getCardsForRule } from '../data/knowledgeCards.js'
import { getSolutionById } from '../data/solutionLibrary.js'
import { getSubtypeById } from '../data/noiseSubtypes.js'
import Disclaimer from '../components/Disclaimer.jsx'

export default function ResultPage({ answers, onReset }) {
  let result
  let matchedType = 'unclear_need_recording'
  let matchedLabel = ''
  let confidence = '低'
  let matchedFactors = []
  let scores = {}
  let debugInfo = null
  let sourceSubtype = null
  let sourceSubtypeName = ''
  let secondarySubtypes = []
  let matchedKeywords = []

  try {
    // 先用新的 diagnoseNoise，失败则回退到旧 evaluateRules
    const ev = diagnoseNoise(answers)
    result = ev.result
    matchedType = ev.type
    matchedLabel = ev.label
    confidence = ev.confidence
    matchedFactors = ev.matchedFactors
    scores = ev.scores || {}
    debugInfo = ev.debug
    sourceSubtype = ev.sourceSubtype
    sourceSubtypeName = ev.sourceSubtypeName || ''
    secondarySubtypes = ev.secondarySubtypes || []
    matchedKeywords = ev.matchedKeywords || []
  } catch (e) {
    console.error('diagnoseNoise error, fallback to evaluateRules:', e)
    try {
      const ev = evaluateRules(answers)
      result = ev.result
      matchedType = ev.type
      matchedLabel = ev.label
      confidence = ev.confidence
      matchedFactors = ev.matchedFactors
      scores = ev.scores || {}
      debugInfo = ev.debug
      sourceSubtype = ev.sourceSubtype
    } catch (e2) {
      console.error('evaluateRules error:', e2)
      result = {
        diagnosis: '噪声来源暂不明确，需要进一步补充信息。',
        transmission: '暂不确定。',
        cause: '用户描述信息不足，或可能存在多个噪声源叠加。',
        notRecommended: '不要急于购买材料或施工。',
        nextStep: '先记录声音出现时间、持续时间、位置变化、开窗关窗对比、室内外对比，再进一步判断。',
        needsTesting: false,
        needsConsultation: true,
      }
    }
  }
  const r = result

  const cards = getCardsForRule(matchedType)
  const solution = sourceSubtype ? getSolutionById(sourceSubtype) : null
  const isDebugMode =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("debug") === "1"
  const [expandedIds, setExpandedIds] = useState([])
  const [expandedSolutionSections, setExpandedSolutionSections] = useState(['solutionDirections', 'howToConfirm'])
  const [showChecklist, setShowChecklist] = useState(false)
  const [showConsultation, setShowConsultation] = useState(false)

  const toggleCard = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    )
  }

  const toggleSolutionSection = (id) => {
    setExpandedSolutionSections((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    )
  }

  const handleGenerateChecklist = () => {
    setShowChecklist(true)
  }

  const handleConsultation = () => {
    setShowConsultation(true)
  }

  const closeModals = () => {
    setShowChecklist(false)
    setShowConsultation(false)
  }

  /** 置信度对应的 UI 标签和颜色 */
  const confidenceMap = {
    high: { label: '较高', className: 'confidence-high' },
    高: { label: '较高', className: 'confidence-high' },
    中: { label: '中等', className: 'confidence-mid' },
    低: { label: '较低', className: 'confidence-low' },
  }
  const conf = confidenceMap[confidence] || { label: '较低', className: 'confidence-low' }

  return (
    <div className="page page-result">
      <div className="result-container">
        <h1 className="result-title">初步判断结果</h1>

        {/* 诊断类型标题 */}
        {matchedLabel && (
          <section className="result-section">
            <h3 className="result-label">初步判断的噪声类型</h3>
            <p className="result-value">
              {matchedLabel}
              <span className={`confidence-badge ${conf.className}`}>
                置信度：{conf.label}
              </span>
            </p>
            {sourceSubtypeName && (
              <p className="result-subvalue" style={{ marginTop: 4, fontSize: '0.9rem', color: '#64748b' }}>
                具体来源疑似：{sourceSubtypeName}
              </p>
            )}
            {matchedKeywords.length > 0 && (
              <p className="result-subvalue" style={{ marginTop: 4, fontSize: '0.85rem', color: '#94a3b8' }}>
                命中的关键信息：{matchedKeywords.slice(0, 6).join('、')}{matchedKeywords.length > 6 ? '...' : ''}
              </p>
            )}
          </section>
        )}

        {/* 判断依据 */}
        {matchedFactors.length > 0 && (
          <section className="result-section result-section--factors">
            <h3 className="result-label">判断依据</h3>
            <ul className="factors-list">
              {matchedFactors.map((f, i) => (
                <li key={i} className="factors-item">{f}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ---- 标准字段 ---- */}
        <section className="result-section">
          <h3 className="result-label">可能的传播方式</h3>
          <p className="result-value">{r.transmission}</p>
        </section>

        <section className="result-section">
          <h3 className="result-label">常见原因</h3>
          <p className="result-value">{r.cause}</p>
        </section>

        <section className="result-section result-section--warn">
          <h3 className="result-label">不建议优先采用的方法</h3>
          <p className="result-value">{r.notRecommended}</p>
        </section>

        <section className="result-section">
          <h3 className="result-label">建议下一步排查</h3>
          <p className="result-value">{r.nextStep}</p>
        </section>

        <section className="result-section">
          <h3 className="result-label">是否建议第三方检测</h3>
          <p className="result-value">
            {r.needsTesting
              ? '建议在有条件时委托有资质的检测机构进行现场检测，以获取更准确的数据。'
              : '根据当前描述，暂时不一定需要第三方检测，可先按建议排查后视情况决定。'}
          </p>
        </section>

        <section className="result-section">
          <h3 className="result-label">是否建议人工咨询</h3>
          <p className="result-value">
            {r.needsConsultation
              ? '建议进一步咨询声学专业人员，结合现场情况获取更有针对性的建议。'
              : '根据当前判断，可以先自行排查和改善，如有需要再咨询专业人员。'}
          </p>
        </section>

        {/* ---- 具体来源解决方案 ---- */}
        {solution && (
          <section className="solution-section">
            <h2 className="solution-section-title">
              针对该来源的常见解决方向
              <span className="solution-badge">{solution.title}</span>
            </h2>

            {/* 典型症状 */}
            <div className={`solution-item ${expandedSolutionSections.includes('typicalSymptoms') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('typicalSymptoms')}>
                <span>典型表现</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('typicalSymptoms') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list">
                  {solution.typicalSymptoms?.length > 0
                    ? solution.typicalSymptoms.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无典型表现信息。</li>}
                </ul>
              </div>
            </div>

            {/* 怎么进一步确认 — 默认展开 */}
            <div className={`solution-item ${expandedSolutionSections.includes('howToConfirm') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('howToConfirm')}>
                <span>怎么进一步确认</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('howToConfirm') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list">
                  {solution.howToConfirm?.length > 0
                    ? solution.howToConfirm.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无进一步确认建议，建议结合现场情况排查。</li>}
                </ul>
              </div>
            </div>

            {/* 常见原因 */}
            <div className={`solution-item ${expandedSolutionSections.includes('commonCauses') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('commonCauses')}>
                <span>常见原因</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('commonCauses') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list">
                  {solution.commonCauses?.length > 0
                    ? solution.commonCauses.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无非普适性常见原因信息。</li>}
                </ul>
              </div>
            </div>

            {/* 可能的解决方向 — 默认展开 */}
            <div className={`solution-item ${expandedSolutionSections.includes('solutionDirections') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('solutionDirections')}>
                <span>可能的解决方向</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('solutionDirections') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list solution-list--action">
                  {solution.solutionDirections?.length > 0
                    ? solution.solutionDirections.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无普适性解决方向，建议咨询专业人员。</li>}
                </ul>
              </div>
            </div>

            {/* 不推荐的做法 */}
            <div className={`solution-item ${expandedSolutionSections.includes('avoidMethods') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('avoidMethods')}>
                <span>不建议优先采用的方法</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('avoidMethods') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list solution-list--avoid">
                  {solution.avoidMethods?.length > 0
                    ? solution.avoidMethods.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无非普适性避坑建议。</li>}
                </ul>
              </div>
            </div>

            {/* 检测建议 */}
            <div className={`solution-item ${expandedSolutionSections.includes('testingAdvice') ? 'solution-item--open' : ''}`}>
              <button className="solution-item-header" onClick={() => toggleSolutionSection('testingAdvice')}>
                <span>如考虑检测的建议</span>
                <span className="solution-arrow">{expandedSolutionSections.includes('testingAdvice') ? '−' : '+'}</span>
              </button>
              <div className="solution-item-body">
                <ul className="solution-list">
                  {solution.testingAdvice?.length > 0
                    ? solution.testingAdvice.map((s, i) => <li key={i}>{s}</li>)
                    : <li className="factors-item">暂无普适性检测建议，建议咨询专业检测机构。</li>}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* ---- 复合噪声提示 ---- */}
        {secondarySubtypes.length > 0 && (
          <section className="result-section result-section--composite">
            <h3 className="result-label">也需要留意的可能情况</h3>
            <p className="result-value" style={{ marginBottom: 8, fontSize: '0.9rem', color: '#64748b' }}>
              系统还识别到以下可能相关因素，建议结合现场情况进一步排查：
            </p>
            <ul className="factors-list">
              {secondarySubtypes.map((st, i) => {
                const info = getSubtypeById(st)
                const stName = info?.name || '其他可能来源'
                return <li key={i} className="factors-item">{stName}</li>
              })}
            </ul>
          </section>
        )}

        {/* ---- 是否超标提示 ---- */}
        <section className="result-section result-section--info">
          <h3 className="result-label">是否超标，怎么判断</h3>
          <p className="result-value">
            仅凭问卷描述无法判断是否超标。是否超标需要结合现场检测数据、检测时间、测点位置、适用标准和噪声类型综合判断。
          </p>
          {(matchedType === 'commercial_entertainment_noise' ||
            matchedType === 'mechanical_equipment_noise' ||
            matchedType === 'intentional_vibration_noise' ||
            matchedType === 'unknown_low_frequency_noise' ||
            sourceSubtype === 'bar_music_noise' ||
            sourceSubtype === 'resonance_speaker_noise') && (
            <p className="result-value" style={{ marginTop: 8 }}>
              建议提前确认检测机构是否支持 1/3 倍频程分析，必要时结合振动排查。
            </p>
          )}
        </section>

        {/* ---- 现在先做三件事 ---- */}
        <section className="result-section result-section--action">
          <h3 className="result-label">你现在可以先做这三件事</h3>
          <ol className="factors-list" style={{ listStyle: 'decimal', paddingLeft: 20 }}>
            <li className="factors-item">
              <strong>连续记录 3–7 天噪声日志：</strong>记录日期、开始时间、结束时间、声音类型、持续时间。
            </li>
            <li className="factors-item">
              <strong>声音出现时录视频：</strong>尽量拍到手机时间、房间位置和声音过程。
            </li>
            <li className="factors-item">
              <strong>声音正在发生时联系物业：</strong>请物业或管理方到房间现场确认，不要只在白天无声时沟通。
            </li>
          </ol>
        </section>

        <Disclaimer variant="result" />

        {/* 科普卡片 */}
        {cards.length > 0 && (
          <section className="knowledge-section">
            <h2 className="knowledge-section-title">你可能还需要了解</h2>
            {cards.map((card) => {
              const isOpen = expandedIds.includes(card.id)
              return (
                <div
                  key={card.id}
                  className={`knowledge-card ${isOpen ? 'knowledge-card--open' : ''}`}
                >
                  <button
                    className="knowledge-card-header"
                    onClick={() => toggleCard(card.id)}
                  >
                    <span>{card.title}</span>
                    <span className="knowledge-arrow">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className="knowledge-card-body">
                    <p className="knowledge-content">{card.content}</p>
                    {card.actionTips.length > 0 && (
                      <>
                        <p className="knowledge-tips-label">你现在可以做：</p>
                        <ul className="knowledge-tips">
                          {card.actionTips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </section>
        )}

        {/* 开发环境 debug — 仅开发环境且 URL 带 ?debug=1 时显示 */}
        {isDebugMode && debugInfo && (
          <details className="debug-panel" style={{ marginTop: 24, padding: 12, background: '#f1f5f9', borderRadius: 8, fontSize: '0.8rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600, color: '#475569' }}>🐛 Debug</summary>
            <pre style={{ marginTop: 8, whiteSpace: 'pre-wrap', lineHeight: 1.6, color: '#334155' }}>
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </details>
        )}

        <div className="result-actions">
          <button className="btn btn-primary btn-block" onClick={handleGenerateChecklist}>
            生成我的噪声排查清单
          </button>
          <button className="btn btn-secondary btn-block" onClick={handleConsultation}>
            预约人工声学咨询
          </button>
        </div>

        {/* ---- 排查清单弹窗 ---- */}
        {showChecklist && (
          <div className="modal-overlay" onClick={closeModals}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 className="modal-title">噪声排查清单</h2>
              <div className="modal-body">
                <p>请先按以下方式记录：</p>
                <ol className="factors-list" style={{ listStyle: 'decimal', paddingLeft: 20 }}>
                  <li className="factors-item">连续记录 3–7 天；</li>
                  <li className="factors-item">记录日期、开始时间、结束时间；</li>
                  <li className="factors-item">记录声音类型，例如嗡嗡声、咚咚声、拖椅子声、说话声、风机声等；</li>
                  <li className="factors-item">记录声音出现位置，例如卧室、客厅、卫生间、靠窗、靠墙、床头等；</li>
                  <li className="factors-item">声音出现时录视频，尽量拍到手机时间和房间位置；</li>
                  <li className="factors-item">如果怀疑设备噪声，记录是否与电梯、水泵、风机、空调、商铺营业时间同步；</li>
                  <li className="factors-item">声音正在发生时联系物业或管理方到现场确认；</li>
                  <li className="factors-item">保留微信沟通记录、物业反馈和检测记录。</li>
                </ol>
              </div>
              <button className="btn btn-primary btn-block" onClick={closeModals}>
                我知道了
              </button>
            </div>
          </div>
        )}

        {/* ---- 咨询弹窗 ---- */}
        {showConsultation && (
          <div className="modal-overlay" onClick={closeModals}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 className="modal-title">人工声学咨询暂未开放</h2>
              <div className="modal-body">
                <p>人工咨询功能将在下一版开放。建议你先准备以下信息，后续咨询会更高效：</p>
                <ol className="factors-list" style={{ listStyle: 'decimal', paddingLeft: 20 }}>
                  <li className="factors-item">噪声出现的时间规律；</li>
                  <li className="factors-item">录音或视频证据；</li>
                  <li className="factors-item">怀疑的噪声来源；</li>
                  <li className="factors-item">房间平面位置或简单示意；</li>
                  <li className="factors-item">物业是否到现场确认；</li>
                  <li className="factors-item">是否做过第三方检测；</li>
                  <li className="factors-item">检测报告或相关数据。</li>
                </ol>
              </div>
              <button className="btn btn-primary btn-block" onClick={closeModals}>
                我知道了
              </button>
            </div>
          </div>
        )}

        <div className="result-footer">
          <button className="btn btn-link" onClick={onReset}>
            ← 重新判断
          </button>
        </div>
      </div>
    </div>
  )
}
