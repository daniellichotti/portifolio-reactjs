import { useEffect, useState } from 'react'

export function useTypewriter(words: string[], typeMs = 70, pauseMs = 1600) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]

    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pauseMs)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      const t = setTimeout(() => {
        setDeleting(false)
        setIndex((i) => i + 1)
      }, 250)
      return () => clearTimeout(t)
    }

    const t = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? typeMs / 2 : typeMs,
    )
    return () => clearTimeout(t)
  }, [text, deleting, index, words, typeMs, pauseMs])

  return text
}
