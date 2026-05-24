import { useState, useEffect } from 'react'

export default function QuestionCard({ question, currentAnswer, onAnswer }) {
  const isMultiple = question.selectionType === 'multiple'

  const selectedOptions = currentAnswer?.selectedOptions || []
  const otherText = currentAnswer?.otherText || ''

  const [showOther, setShowOther] = useState(otherText.length > 0)
  const [localOtherText, setLocalOtherText] = useState(otherText)

  useEffect(() => {
    setShowOther(otherText.length > 0)
    setLocalOtherText(otherText)
  }, [otherText])

  const toggleOption = (value) => {
    if (value === '不确定') {
      onAnswer({ selectedOptions: ['不确定'], otherText: '' })
      setShowOther(false)
      return
    }

    if (value === '__other__') {
      if (!isMultiple) {
        onAnswer({ selectedOptions: [], otherText })
      }
      setShowOther(true)
      return
    }

    // Normal option selected
    if (isMultiple) {
      let updated
      if (selectedOptions.includes(value)) {
        updated = selectedOptions.filter((v) => v !== value)
      } else {
        updated = selectedOptions.filter((v) => v !== '不确定')
        updated.push(value)
      }
      onAnswer({ selectedOptions: updated, otherText })
    } else {
      // Single: replace selection & clear other
      onAnswer({ selectedOptions: [value], otherText: '' })
      setShowOther(false)
    }
  }

  const handleOtherInput = (text) => {
    setLocalOtherText(text)
    onAnswer({ selectedOptions, otherText: text })
  }

  const isSelected = (value) => {
    if (value === '__other__') return showOther
    return selectedOptions.includes(value)
  }

  return (
    <div className="question-card">
      <h2 className="question-text">{question.text}</h2>
      <p className="question-hint">
        {isMultiple ? '可多选。' : '请选择最符合的一项。'}
        {question.required ? ' 必填' : ' 可跳过'}
      </p>

      <div className="question-options">
        {question.options.map((opt) => (
          <label
            key={opt.value}
            className={`option-label ${isSelected(opt.value) ? 'option-label--selected' : ''} ${isMultiple ? 'option-label--multi' : ''}`}
          >
            <input
              type={isMultiple ? 'checkbox' : 'radio'}
              name={question.id}
              value={opt.value}
              checked={isSelected(opt.value)}
              onChange={() => toggleOption(opt.value)}
            />
            <span className="option-text">{opt.label}</span>
            {isMultiple && isSelected(opt.value) && opt.value !== '__other__' && (
              <span className="option-checkmark">✓</span>
            )}
          </label>
        ))}
      </div>

      {showOther && (
        <div className="custom-input-wrap">
          <input
            type="text"
            className="custom-input"
            placeholder="请输入你的描述..."
            value={localOtherText}
            onChange={(e) => handleOtherInput(e.target.value)}
            autoFocus
          />
        </div>
      )}
    </div>
  )
}
