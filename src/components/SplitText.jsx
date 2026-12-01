import { Fragment } from 'react'


export default function SplitText({ text, as: Tag = 'span', className = '', by = 'chars', srText = true }) {
  const words = text.split(' ')
  let charIndex = 0

  return (
    <Tag className={`split ${className}`.trim()}>
      {srText && <span className="sr-only">{text}</span>}
      <span className="split-inner" aria-hidden="true">
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            <span className="word">
              {by === 'words' ? (
                <span className="word-inner">{word}</span>
              ) : (
                Array.from(word).map((ch, ci) => {
                  const i = charIndex++
                  return (
                    <span className="char" style={{ '--i': i }} key={ci}>
                      {ch}
                    </span>
                  )
                })
              )}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}
