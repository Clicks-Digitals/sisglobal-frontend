import { Fragment } from 'react'

/**
 * Headings that break over two lines and stress a phrase are stored as plain
 * text: a new line is a line break, and *stars* mark the stressed words.
 */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 ? <br /> : null}
          {line.split(/\*([^*]+)\*/).map((part, partIndex) =>
            partIndex % 2 ? <em key={partIndex}>{part}</em> : part ? <Fragment key={partIndex}>{part}</Fragment> : null,
          )}
        </Fragment>
      ))}
    </>
  )
}
