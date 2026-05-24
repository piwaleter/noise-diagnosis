import { useState } from 'react'
import { questions } from '../data/questions.js'
import QuestionCard from '../components/QuestionCard.jsx'

const TOTAL = questions.length

export default function QuestionnairePage({ onComplete, onBack }) {
  const [step, setStep] = useState(0)          // 0 ~ TOTAL-1 = 选择题, TOTAL = 补充描述
  const [showSupplement, setShowSupplement] = useState(false)
  const [answers, setAnswers] = useState({})
  const [supplement, setSupplement] = useState('')
  const [error, setError] = useState('')

  const currentQ = questions[step]

  /** 当用户选择某个选项时 */
  const handleAnswer = (id, ans) => {
    setError('')
    setAnswers((prev) => ({ ...prev, [id]: ans }))
  }

  /** 判断题目是否已完成 */
  const isAnswered = (questionId) => {
    const a = answers[questionId]
    if (!a) return false
    return a.selectedOptions?.length > 0 || (a.otherText?.trim()?.length > 0)
  }

  /** 进入下一步 */
  const handleNext = () => {
    // 必填校验
    if (currentQ && currentQ.required) {
      if (!isAnswered(currentQ.id)) {
        setError('请至少选择一个选项，或填写其他情况。')
        return
      }
    }

    setError('')

    if (step < TOTAL - 1) {
      setStep((s) => s + 1)
    } else {
      // 选择题完成，进入补充描述
      setShowSupplement(true)
    }
  }

  /** 上一步 */
  const handlePrev = () => {
    setError('')
    if (step > 0) {
      setStep((s) => s - 1)
    } else {
      onBack()
    }
  }

  /** 提交全部 */
  const handleSubmit = () => {
    onComplete({
      ...answers,
      supplement: supplement.trim(),
    })
  }

  // ---------- 补充描述页 ----------
  if (showSupplement) {
    return (
      <div className="page page-questionnaire">
        <div className="questionnaire-container">
          <div className="questionnaire-header">
            <button className="btn-back" onClick={() => setShowSupplement(false)}>
              ← 返回
            </button>
            <span className="progress-text" style={{ visibility: 'hidden' }}>&nbsp;</span>
          </div>

          <div className="question-card">
            <h2 className="question-text">请用一句话描述你的噪声问题</h2>
            <p className="question-hint">选填，越详细越有助于判断</p>
            <textarea
              className="supplement-textarea"
              placeholder="例如：晚上睡觉时，卧室里一直有嗡嗡声，感觉像从楼下设备房传来。&#10;&#10;例如：楼上小孩跑跳，天花板传来咚咚声，晚上最明显。"
              value={supplement}
              onChange={(e) => setSupplement(e.target.value)}
              rows={5}
            />
          </div>

          <div className="questionnaire-footer">
            <div />
            <button className="btn btn-primary" onClick={handleSubmit}>
              查看结果
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ---------- 选择题页 ----------
  if (!currentQ) return null

  return (
    <div className="page page-questionnaire">
      <div className="questionnaire-container">
        <div className="questionnaire-header">
          <button className="btn-back" onClick={handlePrev}>
            ← 返回
          </button>
          <span className="progress-text">第 {step + 1} / {TOTAL} 题</span>
        </div>

        <div className="progress-bar-wrap">
          <div
            className="progress-bar-fill"
            style={{ width: `${((step + 1) / TOTAL) * 100}%` }}
          />
        </div>

        <QuestionCard
          question={currentQ}
          currentAnswer={answers[currentQ.id]}
          onAnswer={(ans) => handleAnswer(currentQ.id, ans)}
        />

        {error && <p className="error-msg">{error}</p>}

        <div className="questionnaire-footer">
          <div />
          <button className="btn btn-primary" onClick={handleNext}>
            {step < TOTAL - 1 ? '下一题' : '下一步'}
          </button>
        </div>
      </div>
    </div>
  )
}
