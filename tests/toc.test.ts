import assert from 'node:assert/strict'
import { test } from 'node:test'
import { extractHeadings, slugifyHeading } from '../lib/toc'

test('collects level 2 and 3 headings and ignores deeper ones', () => {
  const markdown = ['## 开始', '### 细节', '#### 太深了', '# 一级不算'].join('\n\n')
  assert.deepEqual(extractHeadings(markdown), [
    { depth: 2, text: '开始', id: '开始' },
    { depth: 3, text: '细节', id: '细节' },
  ])
})

test('skips headings that live inside fenced code blocks', () => {
  const markdown = [
    '## 真实标题',
    '```md',
    '## 代码里的井号',
    '```',
    '~~~',
    '## 波浪围栏里也不算',
    '~~~',
    '## 结尾',
  ].join('\n')
  assert.deepEqual(
    extractHeadings(markdown).map(({ text }) => text),
    ['真实标题', '结尾'],
  )
})

test('strips inline markdown from heading text and slugs it', () => {
  const markdown = '## `useEffect` 与 **引号** [链接](https://example.com)\n### A & B: 说明'
  assert.deepEqual(extractHeadings(markdown), [
    { depth: 2, text: 'useEffect 与 引号 链接', id: 'useeffect-与-引号-链接' },
    { depth: 3, text: 'A & B: 说明', id: 'a-b-说明' },
  ])
})

test('deduplicates repeated heading ids', () => {
  const markdown = '## 重复\n## 重复\n## 重复'
  assert.deepEqual(
    extractHeadings(markdown).map(({ id }) => id),
    ['重复', '重复-1', '重复-2'],
  )
})

test('falls back to a stable slug for headings with no letters or numbers', () => {
  assert.equal(slugifyHeading('!!!'), 'section')
  assert.equal(slugifyHeading('  Hello   World  '), 'hello-world')
  assert.deepEqual(extractHeadings('## ！！！'), [{ depth: 2, text: '！！！', id: 'section' }])
})
