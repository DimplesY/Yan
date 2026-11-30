import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ZoomImage } from '../components/zoom-image'

test('keeps the markdown src and alt while wrapping the image for zoom', () => {
  const markup = renderToStaticMarkup(createElement(ZoomImage, { src: '/images/photo.jpg', alt: '桌面照片' }))

  assert.match(markup, /<span data-rmiz="">/)
  assert.match(markup, /<img src="\/images\/photo.jpg" alt="桌面照片"/)
})

test('renders an empty alt instead of dropping the attribute', () => {
  const markup = renderToStaticMarkup(createElement(ZoomImage, { src: '/images/photo.jpg' }))
  assert.match(markup, /<img src="\/images\/photo.jpg" alt=""/)
})
