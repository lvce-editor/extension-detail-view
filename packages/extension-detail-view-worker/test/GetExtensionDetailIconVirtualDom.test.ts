import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getExtensionDetailIconVirtualDom } from '../src/parts/GetExtensionDetailIconVirtualDom/GetExtensionDetailIconVirtualDom.ts'

test('getExtensionDetailIconVirtualDom returns correct virtual DOM node', () => {
  const iconSrc = 'test-icon.png'
  const result = getExtensionDetailIconVirtualDom(iconSrc)

  expect(result).toStrictEqual({
    alt: '',
    childCount: 0,
    className: ClassNames.ExtensionDetailIcon,
    draggable: false,
    onContextMenu: 11,
    src: iconSrc,
    type: VirtualDomElements.Img,
  })
})
